import { Application } from "pixi.js";
import { Game } from "./Game.ts";

let game: Game;
let app: Application;
declare global {
  var __PIXI_APP__: Application;
}

window.onload = async () => {
  app = new Application();
  // used for pixiJS chrome extension
  globalThis.__PIXI_APP__ = app;

  await app.init({
    width: window.innerWidth,
    height: window.innerHeight,
    background: "#1099bb",
    antialias: true,
    resolution: window.devicePixelRatio || 1,
    autoDensity: true,
    resizeTo: window,
  });
  document.getElementById("pixi-container")!.appendChild(app.canvas);

  game = new Game(app);
  await game.initGame();
  game.resize(app.screen.width, window.innerHeight);
  await game.start();
};

window.addEventListener("resize", () => {
  const width = window.visualViewport?.width ?? window.innerWidth;
  const height = window.visualViewport?.height ?? window.innerHeight;

  app.renderer.resize(width, height);
  game?.resize(width, height);
});
