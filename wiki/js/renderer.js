export class Renderer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);

    if (!this.container) {
      throw new Error(`Container ${containerId} não encontrado`);
    }

    this.currentView = null;
  }

  clear() {
    this.container.innerHTML = "";
  }

  render(element) {
    this.clear();

    if (element) {
      this.container.appendChild(element);
    }

    this.currentView = element;
  }

  append(element) {
    if (!element) {
      return;
    }

    this.container.appendChild(element);
  }

  createSection(className = "") {
    const section = document.createElement("section");

    if (className) {
      section.className = className;
    }

    return section;
  }

  createTitle(text) {
    const title = document.createElement("h1");

    title.textContent = text;

    return title;
  }
}
