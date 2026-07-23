import { icons } from '../utils/icons.js';
import { getAvatarColor, getInitials } from '../utils/avatarColor.js';

/**
 * DetailModal.js
 * Modal de detalhes completos do representante. Usa o elemento <dialog>
 * nativo do HTML5, que já resolve gratuitamente: foco preso dentro do
 * modal, fechamento com ESC, e camada de sobreposição (::backdrop).
 *
 * @param {HTMLElement} root  Elemento onde o <dialog> será montado.
 */
export function mountDetailModal(root) {
  root.innerHTML = `
    <dialog class="detail-modal" data-detail-modal aria-labelledby="detail-modal-title">
      <header class="detail-modal__header">
        <div class="detail-modal__identity">
          <div class="detail-modal__avatar" data-modal-avatar aria-hidden="true"></div>
          <h2 class="detail-modal__name" id="detail-modal-title" data-modal-name></h2>
        </div>
        <button type="button" class="detail-modal__close" data-modal-close aria-label="Fechar detalhes">
          ${icons.close}
        </button>
      </header>
      <div class="detail-modal__body">
        <section class="detail-modal__section">
          <p class="detail-modal__label">Telefone</p>
          <p class="detail-modal__phone" data-modal-phone></p>
        </section>
        <section class="detail-modal__section">
          <p class="detail-modal__label" data-modal-companies-label></p>
          <ul class="chip-list" data-modal-companies></ul>
        </section>
      </div>
    </dialog>
  `;

  const dialog = root.querySelector('[data-detail-modal]');
  const avatarEl = root.querySelector('[data-modal-avatar]');
  const nameEl = root.querySelector('[data-modal-name]');
  const phoneEl = root.querySelector('[data-modal-phone]');
  const companiesLabelEl = root.querySelector('[data-modal-companies-label]');
  const companiesListEl = root.querySelector('[data-modal-companies]');
  const closeButton = root.querySelector('[data-modal-close]');

  closeButton.addEventListener('click', () => dialog.close());

  // Fecha ao clicar fora do conteúdo (na área do ::backdrop).
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  return {
    /** Preenche e abre o modal com os dados de um representante. */
    open(representante) {
      const { nome, telefone, empresas } = representante;
      const { bg, fg } = getAvatarColor(nome);

      avatarEl.style.backgroundColor = bg;
      avatarEl.style.color = fg;
      avatarEl.textContent = getInitials(nome);

      nameEl.textContent = nome;

      if (telefone) {
        phoneEl.classList.remove('detail-modal__phone--empty');
        phoneEl.innerHTML = `
          <span class="detail-modal__phone-icon">${icons.phone}</span>
          <span>${telefone}</span>
        `;
      } else {
        phoneEl.classList.add('detail-modal__phone--empty');
        phoneEl.innerHTML = `
          <span class="detail-modal__phone-icon">${icons.phone}</span>
          <span>Não informado</span>
        `;
      }

      companiesLabelEl.textContent = `Empresas representadas (${empresas.length})`;
      companiesListEl.innerHTML = empresas
        .map((empresa) => `<li class="chip">${empresa}</li>`)
        .join('');

      dialog.showModal();
    },
  };
}
