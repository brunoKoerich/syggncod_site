import { CardItem } from "../components/CardItem.js";
import { SearchBar } from "../components/SearchBar.js";

export class HomeView {
  static create(options = {}) {
    const {
      items = [],
      onSearch = null,
      navigate = null,
    } = options;

    const page = document.createElement("main");
    page.className = "home-view";


    /*Cabeçalho*/

    const title = document.createElement("h1");
    title.textContent = "SYGG WIKI";
    page.appendChild(title);

    /*Pesquisa*/

    const search = SearchBar.create({
      placeholder: "Pesquisar itens...",

      onSearch: (text) => {
        const value = text.toLowerCase();

        const filtered = items.filter((item) => {
          return (
            item.nome.toLowerCase().includes(value) ||
            item.id.toLowerCase().includes(value) ||
            item.type.toLowerCase().includes(value)
          );
        });

        renderItems(filtered);

        if (onSearch) {
          onSearch(text);
        }
      },
    });

    page.appendChild(search);


    /*Botão Mobs*/
    const mobsLink = document.createElement("button");
    mobsLink.className = "home-navigation-link";
    mobsLink.textContent = "Drops e Mobs";
    mobsLink.onclick = () => {
      if (options.onMobsClick) {
        options.onMobsClick();
      }
    };
    page.appendChild(mobsLink);

    /*Área de itens*/

    const sectionTitle = document.createElement("h2");
    sectionTitle.textContent = "Itens";
    page.appendChild(sectionTitle);
    const grid = document.createElement("div");
    grid.className = "item-grid";

    const renderItems = (list) => {
      grid.innerHTML = "";

      list.forEach((item) => {
        const card = CardItem.create({
          entity: item,
          navigate,
        });

        grid.appendChild(card);
      });
    };

    renderItems(items);
    page.appendChild(grid);
    return page;
  }
}
