import { EntityView } from "./EntityView.js";
import { Slot } from "../components/Slot.js";

export class MobView {

  static create({
    entity,
    wiki,
    navigate = null,
    onBack = null
  }) {

    /*
        Header
    */

    const icon = Slot.create({
      entity,
      size: 96
    });

    const info = document.createElement("div");

    info.className = "item-info";
    info.classList.add("mob-info");

    const title = document.createElement("h1");

    title.textContent = entity.nome;

    const description = document.createElement("p");

    description.className = "item-description";

    description.textContent = entity.descricao || "";

    info.appendChild(title);
    info.appendChild(description);


    /*
        Drops
    */

    const sections = [];

    const drops = entity.dados?.drops || [];

    if (drops.length) {

      const content = [];

      drops.forEach((drop) => {

        /*
            Linha
        */

        const row = document.createElement("div");

        row.className = "drop-entry";
        row.classList.add("obtido-de");


        /*
            Item
        */

        const item = wiki.resolve(
          "item:" + drop.item
        );


        /*
            Slot
        */

        const slot = Slot.create({
          entity: item,

          size: 64,

          quantity: drop.quantidade_max,

          clickable: true,

          navigate
        });

        row.appendChild(slot);


        /*
            Informações
        */

        const text = document.createElement("div");


        text.innerHTML = `
          <strong>${item.nome}</strong><br>
          Chance: ${drop.chance}%<br>
          Quantidade: ${drop.quantidade_min}
        `;

        row.appendChild(text);


        /*
            Adicionar linha
        */

        content.push(row);

      });


      sections.push({
        title: "Drops",

        content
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


    /*
        Página
    */

    return EntityView.create({

      entity,

      headerContent: [
        icon,
        info
      ],

      sections,

      footerContent: [
        back
      ]

    });

  }

}
