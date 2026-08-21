import { WikiEngine } from "./wiki.js";
import { Renderer } from "./renderer.js";

import { HomeView } from "./views/HomeView.js";
import { ItemView } from "./views/ItemView.js";
import { MobView } from "./views/MobView.js";
import { GroupView } from "./views/GroupView.js";
import { MobListView } from "./views/MobListView.js";

let wiki;
let renderer;
let home;

async function start() {
  wiki = new WikiEngine();

  await wiki.load();

  renderer = new Renderer("app");

  const items = wiki
    .getAll("item")
    .sort((a, b) => a.nome.localeCompare(b.nome));

  const mobs = wiki
    .getAll("mob")
    .sort((a, b) => a.nome.localeCompare(b.nome));

  home = HomeView.create({
    items,
    mobs,

    navigate,

    onMobsClick: openMobs,

    onSearch: (text) => {
      console.log(text);
    },
  });

  renderer.render(home);
}

function openMobs() {
  renderer.render(
    MobListView.create({
      mobs: wiki.getAll("mob").sort((a, b) =>
        a.nome.localeCompare(b.nome)
      ),

      navigate,

      onBack() {
        renderer.render(home);
      },
    }),
  );
}

function navigate(entity) {
  if (!entity) {
    return;
  }

  switch (entity.type) {
    case "item":
      renderer.render(
        ItemView.create({
          entity,

          wiki,

          navigate,

          onBack() {
            renderer.render(home);
          },
        }),
      );

      break;

    case "mob":
      renderer.render(
        MobView.create({
          entity,

          wiki,

          navigate,

          onBack() {
            renderer.render(home);
          },
        }),
      );

      break;

    case "group":
      renderer.render(
        GroupView.create({
          entity,

          wiki,

          navigate,

          onBack() {
            renderer.render(home);
          },
        }),
      );

      break;

    default:
      console.warn("Tipo não suportado:", entity.type);
  }
}



start().catch(console.error);
