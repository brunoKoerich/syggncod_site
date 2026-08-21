export class Tooltip {
  static element = null;

  static init() {
    if (this.element) {
      return;
    }

    this.element = document.createElement("div");

    this.element.className = "tooltip";

    this.element.style.display = "none";

    document.body.appendChild(this.element);
  }

  static show(entity, x, y) {
    this.init();

    this.element.innerHTML = "";

    const title = document.createElement("div");

    title.className = "tooltip-title";

    title.textContent = entity.nome;

    this.element.appendChild(title);

    if (entity.type) {
      const type = document.createElement("div");

      type.className = "tooltip-type";

      type.textContent = entity.type;

      this.element.appendChild(type);
    }

    if (entity.descricao) {
      const description = document.createElement("div");

      description.className = "tooltip-description";

      description.textContent = entity.descricao;

      this.element.appendChild(description);
    }

    this.element.style.left = `${x}px`;

    this.element.style.top = `${y}px`;

    this.element.style.display = "block";
  }

  static hide() {
    if (!this.element) {
      return;
    }

    this.element.style.display = "none";
  }

  static move(x, y) {
    if (!this.element) return;

    this.element.style.left = `${x}px`;
    this.element.style.top = `${y}px`;
  }
}
