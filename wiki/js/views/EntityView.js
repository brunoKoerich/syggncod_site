export class EntityView {
  static create({
    entity,

    headerContent = [],

    sections = [],

    footerContent = [],
  }) {
    const page = document.createElement("main");

    page.className = "entity-page";

    /*
            Cabeçalho
        */

    const header = document.createElement("section");

    header.className = "entity-header";

    headerContent.forEach((element) => header.appendChild(element));

    page.appendChild(header);

    /*
            Seções
        */

    sections.forEach((section) => {
      const block = document.createElement("section");

      block.className = "entity-section";

      const title = document.createElement("h2");

      title.textContent = section.title;

      block.appendChild(title);

      section.content.forEach((element) => {
        block.appendChild(element);
      });

      page.appendChild(block);
    });

    /*
            Rodapé
        */

    if (footerContent.length) {
      const footer = document.createElement("footer");

      footer.className = "entity-footer";

      footerContent.forEach((element) => footer.appendChild(element));

      page.appendChild(footer);
    }

    return page;
  }
}
