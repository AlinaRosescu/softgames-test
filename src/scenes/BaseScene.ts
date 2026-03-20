import { Application, Container, FillGradient, Graphics } from "pixi.js";
import { Game } from "../Game.ts";
import { SceneTitle } from "./SceneTitle.ts";
import { Button } from "../ui/Button.ts";
import { MenuScene } from "./menu/MenuScene.ts";

export class BaseScene extends Container {
  private background: Graphics = new Graphics();
  private backgroundGradient: FillGradient = new FillGradient({
    type: "linear",
    colorStops: [
      { offset: 0, color: 0xaf1c77 }, // Deep Magenta
      { offset: 0.5, color: 0xffffff }, // White Shine
      { offset: 1, color: 0xaf1c77 }, // Deep Magenta
    ],
  });
  private backgroundWidthRatio: number = 0.85;
  private backgroundHeightRatio: number = 0.8;
  protected app: Application;
  protected game: Game;
  protected sceneTitle: SceneTitle | null = null;
  private backButton: Button | null = null;

  constructor(app: Application, game: Game) {
    super();
    this.app = app;
    this.game = game;
  }

  createBackground() {
    this.drawBackground();
    this.addChild(this.background);
    this.addBackButton();
  }

  drawBackground() {
    this.background
      .clear()
      .roundRect(
        0,
        0,
        this.app.screen.width * this.backgroundWidthRatio,
        this.app.screen.height * this.backgroundHeightRatio,
        20,
      )
      .fill(0x1b2234)
      .stroke({
        width: 7,
        fill: this.backgroundGradient,
        alignment: 1,
        alpha: 0.5,
      });
  }

  /**
   * create  back button to main menu
   * @private
   */
  private addBackButton() {
    this.backButton = new Button(
      "← Menu",
      () => {
        this.game.switchScene(new MenuScene(this.app, this.game));
      },
      120,
      40,
    );

    this.addChild(this.backButton);
    this.positionBackButton();
  }

  private positionBackButton() {
    if (!this.backButton) return;
    this.backButton.pivot.set(0, 0);
    this.backButton.position.set(
      this.app.screen.width * 0.08,
      this.app.screen.height * 0.045,
    );
  }

  /**
   * create the title for the current scene
   * @param titleText
   */
  createSceneTitle(titleText: string) {
    this.sceneTitle = new SceneTitle(titleText, this.width);
    this.addChild(this.sceneTitle);
  }

  async init() {}

  start() {}

  resize(width: number, height: number) {
    // Redraw background at new size
    this.drawBackground();

    // Center the background
    this.background.pivot.set(
      (width * this.backgroundWidthRatio) / 2,
      (height * this.backgroundHeightRatio) / 2,
    );
    this.background.position.set(width / 2, height / 2);

    if (this.sceneTitle) {
      this.sceneTitle.resize(width);
      this.sceneTitle.pivot.set(
        this.sceneTitle.width / 2,
        this.sceneTitle.height / 2,
      );
      this.sceneTitle.position.set(
        width / 2,
        (this.app.screen.height * (1 - this.backgroundHeightRatio)) / 2,
      );
    }
    this.positionBackButton();
  }

  stop() {}
}
