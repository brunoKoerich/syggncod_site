import { Tooltip } from "./Tooltip.js";

export class Slot {
  static create(options = {}) {
    const { entity, size = 64, quantity = null, navigate = null } = options;

    const element = document.createElement("div");

    element.className = "slot";

    element.dataset.type = entity?.type ?? "unknown";
    element.dataset.id = entity?.id ?? "";

    element.style.width = `${size}px`;
    element.style.height = `${size}px`;

    /*
        Ícone / Imagem
    */

    if (
      entity?.imagem &&
      (entity.imagem.includes("/") || entity.imagem.includes("."))
    ) {
      const image = document.createElement("img");

      image.className = "slot-image";
      image.src = "imagens/"+entity.imagem;
      image.alt = entity.nome ?? "";

      element.appendChild(image);
    } else {
      const icon = document.createElement("div");

      icon.className = "slot-icon";
      icon.textContent = entity?.imagem || "❓";

      element.appendChild(icon);
    }

    /*
        Quantidade
    */

    if (quantity !== null) {
      const counter = document.createElement("span");

      counter.className = "slot-count";
      counter.textContent = quantity;

      element.appendChild(counter);
    }

    /*
        Tooltip
    */

    element.addEventListener("mouseenter", (event) => {
      Tooltip.show(entity, event.clientX + 12, event.clientY + 12);
    });

    element.addEventListener("mousemove", (event) => {
      Tooltip.move(event.clientX + 12, event.clientY + 12);
    });

    element.addEventListener("mouseleave", () => {
      Tooltip.hide();
    });

    /*
        Navegação
    */

    if (navigate) {
      element.classList.add("clickable");

      element.addEventListener("click", () => {
        navigate(entity);
      });
    }

    return element;
  }
}
