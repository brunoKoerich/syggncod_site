/**
 * utils.js
 * ---------------------------------------------------------------------------
 * Funções utilitárias puras e genéricas, sem conhecimento sobre o domínio
 * do jogo (itens, mobs, crafts). Podem ser reaproveitadas por qualquer
 * camada do projeto (engine, componentes, app).
 * ---------------------------------------------------------------------------
 */

/**
 * Cria um elemento DOM com atributos, classes e filhos de forma declarativa.
 * Evita repetição de document.createElement + setAttribute em todo o projeto.
 *
 * @param {string} tag - Nome da tag (ex: 'div', 'span').
 * @param {Object} [attrs] - Atributos/props. Chaves especiais:
 *   - className: string de classes
 *   - dataset: objeto para data-*
 *   - html: innerHTML direto (usar com cautela, apenas conteúdo confiável)
 *   - on: objeto { evento: handler }
 * @param {Array<Node|string>} [children] - Filhos a anexar.
 * @returns {HTMLElement}
 */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);

  Object.entries(attrs || {}).forEach(([key, value]) => {
    if (value == null) return;
    if (key === "className") {
      node.className = value;
    } else if (key === "dataset") {
      Object.entries(value).forEach(([dk, dv]) => {
        node.dataset[dk] = dv;
      });
    } else if (key === "html") {
      node.innerHTML = value;
    } else if (key === "on") {
      Object.entries(value).forEach(([evt, handler]) =>
        node.addEventListener(evt, handler),
      );
    } else if (key === "style" && typeof value === "object") {
      Object.assign(node.style, value);
    } else {
      node.setAttribute(key, value);
    }
  });

  (Array.isArray(children) ? children : [children]).forEach((child) => {
    if (child == null) return;
    node.appendChild(
      typeof child === "string" ? document.createTextNode(child) : child,
    );
  });

  return node;
}

/** Escapa texto para uso seguro dentro de innerHTML. */
function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Normaliza texto para comparações de busca (minúsculo, sem acentos). */
function normalize(str = "") {
  return String(str)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Converte uma string livre (ex: categoria) em um slug seguro para classes CSS. */
function slugify(str = "") {
  return normalize(str)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Debounce simples para inputs de pesquisa em tempo real. */
function debounce(fn, delay = 150) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/** Capitaliza a primeira letra de uma string. */
function capitalize(str = "") {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export { el, escapeHtml, normalize, slugify, debounce, capitalize };
