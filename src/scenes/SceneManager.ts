import { Container } from "pixi.js";
import { BaseScene } from "./BaseScene.ts";

export class SceneManager {
  private sceneContainer: Container;

  constructor(sceneContainer: Container) {
    this.sceneContainer = sceneContainer;
  }

  switchScene(scene: BaseScene) {
    if (this.sceneContainer.children.length > 0) {
      this.sceneContainer.removeChildAt(0);
    }
    this.sceneContainer.addChild(scene);
  }
}
