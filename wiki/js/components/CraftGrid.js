import { Slot } from "./Slot.js";

export class CraftGrid {
  static create({
      craft,
      wiki,
      navigate = null,
  }) {
    const container = document.createElement("div");

    container.className = "craft-grid";

    const input = document.createElement("div");

    input.className = "craft-input";

    if (!craft.grade) {
      return container;
    }

    craft.grade.forEach((row) => {
      row.forEach((ingredient) => {
        if (ingredient) {
          const entity = wiki.resolveIngredient(ingredient);

        input.appendChild(
            Slot.create({
                entity,
                navigate,
            }),
        );
        } else {
          const empty = document.createElement("div");

          empty.className = "slot";

          input.appendChild(empty);
        }
      });
    });

    container.appendChild(input);

    const arrow = document.createElement("div");

    arrow.className = "craft-arrow";

    arrow.textContent = "→";

    container.appendChild(arrow);

    const result = wiki.resolve("item:" + craft.resultado);

    container.appendChild(
        Slot.create({
            entity: result,
            quantity: craft.quantidade,
            navigate,
        }),
    );

    return container;
  }
}
