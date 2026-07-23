/**
 * debounce.js
 * Adia a execução de uma função até que um intervalo de silêncio tenha
 * passado desde a última chamada. Usado na barra de pesquisa para evitar
 * re-renderizar a grade a cada tecla digitada — essencial de performance
 * quando a base crescer para centenas de representantes.
 *
 * @param {Function} fn        Função a ser executada após o intervalo.
 * @param {number} delayMs     Tempo de espera em milissegundos.
 * @returns {Function}         Versão "debounced" da função original.
 */
export function debounce(fn, delayMs = 200) {
  let timeoutId = null;

  return function debounced(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delayMs);
  };
}
