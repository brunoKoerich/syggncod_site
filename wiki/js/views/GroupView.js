import { EntityView } from "./EntityView.js";
import { Slot } from "../components/Slot.js";

export class GroupView {
  static create({ entity, wiki, navigate = null, onBack = null }) {
    /*
            Header
        */

    const icon = Slot.create({
      entity,
      size: 96,
    });

    const info = document.createElement("div");

    info.className = "item-info";

    const title = document.createElement("h1");
    title.textContent = entity.nome;

    const description = document.createElement("p");
    description.className = "item-description";
    description.textContent = entity.descricao || "";

    info.appendChild(title);
    info.appendChild(description);

    /*
            Itens do grupo
        */

    const content = [];

    const grid = document.createElement("div");

    grid.className = "item-grid";

    const items = wiki.getItemsByGroup(entity.id);

    items.forEach((item) => {
      grid.appendChild(
        Slot.create({
          entity: item,

          navigate,
        }),
      );
    });

    content.push(grid);

    const sections = [
      {
        title: "Itens do grupo",

        content,
      },
    ];

    /*
            Footer
        */

    const back = document.createElement("button");

    back.textContent = "← Voltar";

    if (onBack) {
      back.onclick = onBack;
    }

    return EntityView.create({
      entity,

      headerContent: [icon, info],

      sections,

      footerContent: [back],
    });
  }
}
