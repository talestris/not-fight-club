import { GameApp } from "./modules/app";
import "../scss/main.scss";

document.addEventListener("DOMContentLoaded", () => {
  const game = new GameApp();
  game.render();
});
