import { Slot } from "./Slot.js";

export class CardItem {
  static create(options = {}) {
    const {
      entity,

      navigate = null,
    } = options;

    const card = document.createElement("div");

    card.className = "card-item";

    /*
        Slot
    */

    const slot = Slot.create({
      entity,

      size: 64,

      navigate,
    });

    card.appendChild(slot);

    /*
        Nome
    */

    const name = document.createElement("h3");

    name.textContent = entity.nome;

    card.appendChild(name);

    /*
        Categoria
    */

    if (entity.dados?.categoria) {
      const category = document.createElement("span");

      category.className = "card-category";

      category.textContent = entity.dados.categoria;

      card.appendChild(category);
    }

    return card;
  }
}
