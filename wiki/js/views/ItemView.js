import { EntityView } from "./EntityView.js";
import { Slot } from "../components/Slot.js";
import { CraftGrid } from "../components/CraftGrid.js";

export class ItemView {
  static create({ entity, wiki, navigate = null, onBack = null }) {
    /*
        Header
    */

    const icon = Slot.create({
      entity,
      size: 96,
      navigate,
    });

    const info = document.createElement("div");
    info.className = "item-info";

    const title = document.createElement("h1");
    title.textContent = entity.nome;

    const category = document.createElement("div");
    category.className = "item-category";
    category.textContent = entity.dados?.categoria || entity.categoria || "";

    const description = document.createElement("p");
    description.className = "item-description";
    description.textContent = entity.descricao || "";

    info.appendChild(title);
    info.appendChild(category);
    info.appendChild(description);

    /*
        Sections
    */

    const sections = [];

    /*
        Como criar
    */

    const crafts = wiki.getCrafts(entity.id);

    if (crafts.length > 0) {
      sections.push({
        title: "Como criar",
        content: crafts.map((craft) =>
          CraftGrid.create({
            craft,
            wiki,
            navigate,
          }),
        ),
      });
    }

    /*
        Usado em
    */

    const uses = wiki.getUses(entity.id);

    if (uses.length > 0) {
      sections.push({
        title: "Usado em",
        content: uses.map((craft) =>
          CraftGrid.create({
            craft,
            wiki,
            navigate,
          }),
        ),
      });
    }

    /*
        Obtido de
    */

    const drops = wiki.getDrops(entity.id);

    if (drops.length > 0) {
      const content = [];

      drops.forEach((mob) => {
        const row = document.createElement("div");
        row.className = "drop-entry";
        row.classList.add("obtido-de");

        const mobSlot = Slot.create({
          entity: mob,
          size: 64,
          navigate,
        });

        const text = document.createElement("div");

        text.innerHTML = `
            <strong>${mob.nome}</strong><br>
            Chance: ${mob.chance}%
        `;

        row.appendChild(mobSlot);
        row.appendChild(text);

        content.push(row);
      });

      sections.push({
        title: "Obtido de",
        content,
      });
    }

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
