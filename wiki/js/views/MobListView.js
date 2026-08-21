import { CardItem } from "../components/CardItem.js";

export class MobListView {
  static create({ mobs = [], navigate, onBack }) {
    const page = document.createElement("main");

    page.className = "home-view mob-list-view";

    const title = document.createElement("h1");

    title.textContent = "Drops e Mobs";

    page.appendChild(title);

    const grid = document.createElement("div");

    grid.className = "item-grid";

    mobs.forEach((mob) => {
      const card = CardItem.create({
        entity: mob,
        navigate,
      });

      grid.appendChild(card);
    });

    page.appendChild(grid);

    const back = document.createElement("button");

    back.textContent = "← Voltar";

    back.onclick = onBack;

    page.appendChild(back);

    return page;
  }
}