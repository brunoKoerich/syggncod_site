export class WikiEngine {
  constructor() {
    this.data = {
      items: {},
      crafts: {},
      mobs: {},
      groups: {},
    };
  }

  async load() {
    const [items, crafts, mobs, groups] = await Promise.all([
      this.loadJSON("data/items.json"),

      this.loadJSON("data/crafts.json"),

      this.loadJSON("data/mobs.json"),

      this.loadJSON("data/groups.json"),
    ]);

    this.data.items = this.arrayToMap(items);

    this.data.crafts = crafts;

    this.data.mobs = this.arrayToMap(mobs);

    this.data.groups = this.arrayToMap(groups);

    console.log("Wiki carregada", this.data);
  }

  async loadJSON(path) {
    try {
      const response = await fetch(path);

      if (!response.ok) {
        throw new Error(`Erro carregando ${path}`);
      }

      return await response.json();
    } catch (error) {
      console.warn(error.message);

      return [];
    }
  }

  arrayToMap(array) {
    const map = {};

    if (!Array.isArray(array)) {
      return map;
    }

    array.forEach((entry) => {
      if (entry.id) {
        map[entry.id] = entry;
      }
    });

    return map;
  }

  resolve(reference) {
    if (typeof reference !== "string") {
      return null;
    }

    const separator = reference.indexOf(":");

    if (separator === -1) {
      return null;
    }

    const type = reference.substring(0, separator);

    const id = reference.substring(separator + 1);

    switch (type) {
      case "item":
        return this.createEntity("item", id, this.data.items[id]);

      case "mob":
        return this.createEntity("mob", id, this.data.mobs[id]);

      case "group":
        return this.createEntity("group", id, this.data.groups[id]);

      default:
        console.warn("Tipo desconhecido:", type);

        return null;
    }
  }

  createEntity(type, id, data) {
    if (!data) {
      return this.createPlaceholder(type, id);
    }

    return {
      id,

      type,

      nome: data.nome || id,

      imagem: data.imagem || null,

      descricao: data.descricao || "",

      dados: {
        ...data,
      },
    };
  }

  createPlaceholder(type, id) {
    return {
      id,

      type,

      nome: id,

      imagem: "❓",

      descricao: "Entidade não encontrada.",

      dados: {},
    };
  }

  getAll(type) {
    switch (type) {
      case "item":
        return Object.values(this.data.items).map((item) =>
          this.createEntity("item", item.id, item),
        );

      case "mob":
        return Object.values(this.data.mobs).map((mob) =>
          this.createEntity("mob", mob.id, mob),
        );

      case "group":
        return Object.values(this.data.groups).map((group) =>
          this.createEntity("group", group.id, group),
        );

      default:
        return [];
    }
  }

  getCrafts(itemId) {
    return this.data.crafts.filter((craft) => {
      return craft.resultado === itemId;
    });
  }

  getUses(itemId) {
    return this.data.crafts.filter((craft) => {
      return (
        craft.grade &&
        craft.grade.some((row) =>
          row.some((ingredient) => ingredient === itemId),
        )
      );
    });
  }

  getDrops(itemId) {
    const result = [];

    Object.values(this.data.mobs).forEach((mob) => {
      if (!mob.drops) {
        return;
      }

      mob.drops.forEach((drop) => {
        if (drop.item !== itemId) {
          return;
        }

        const entity = this.createEntity("mob", mob.id, mob);

        entity.chance = drop.chance;
        entity.quantidade_min = drop.quantidade_min;
        entity.quantidade_max = drop.quantidade_max;

        result.push(entity);
      });
    });

    return result;
  }

  getMob(id) {
    return this.resolve("mob:" + id);
  }

  getAllMobs() {
    return this.getAll("mob");
  }

  getItemsByGroup(groupId) {
    return this.getAll("item").filter((item) => {
      return item.dados.grupos?.includes(groupId);
    });
  }

  resolveIngredient(id) {
    if (!id) {
      return null;
    }

    // group:madeira
    if (id.startsWith("group:")) {
      return this.resolve(id);
    }

    // madeira
    return this.resolve("item:" + id);
  }
  
}
