export class SearchBar {
  static create({ placeholder = "", onSearch }) {
    const input = document.createElement("input");

    input.className = "search-input";

    input.placeholder = placeholder;

    input.addEventListener("input", () => {
      if (onSearch) {
        onSearch(input.value);
      }
    });

    return input;
  }
}
