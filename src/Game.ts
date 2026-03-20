import { Application, Assets, Container, Sprite, Text, Texture } from "pixi.js";
import { MenuScene } from "./scenes/menu/MenuScene.ts";
import { BaseScene } from "./scenes/BaseScene.ts";
import { MagicWordsApi } from "./scenes/MagicWords/MagicWordsApi.ts";
import backgroundImg_Portrait from "./assets/mainBackground_portrait.jpg";
import backgroundImg_Landscape from "./assets/mainBackground_landscape.jpg";

export class Game {
  private readonly app: Application;
  private background: Sprite | undefined;
  private gameContainer: Container = new Container();
  private fpsMeter: Text = new Text();
  public api!: MagicWordsApi;
  private backgroundLandscapeTexture!: Texture;
  private backgroundPortraitTexture!: Texture;

  constructor(app: Application) {
    this.app = app;
  }

  /**
   * game initialization
   */
  async initGame() {
    await this.loadApi();
    [this.backgroundLandscapeTexture, this.backgroundPortraitTexture] =
      await Promise.all([
        Assets.load({ src: backgroundImg_Landscape }),
        Assets.load({ src: backgroundImg_Portrait }),
      ]);
    this.background = new Sprite(this.backgroundLandscapeTexture);
    this.resizeBackground(this.app.screen.width, this.app.screen.height);
    this.app.stage.addChild(this.background);

    this.gameContainer.label = "Game Container";
    this.app.stage.addChild(this.gameContainer);

    this.createFPSMeter();
  }

  /**
   * create text to show FPS
   */
  createFPSMeter() {
    this.fpsMeter = new Text({
      text: "FPS: 0",
      style: {
        fontFamily: "Arial",
        fontSize: 16,
        fill: "white",
      },
    });
    this.fpsMeter.position.set(0.0);
    this.app.stage.addChild(this.fpsMeter);
  }

  async loadApi() {
    this.api = new MagicWordsApi(
      "https://private-624120-softgamesassignment.apiary-mock.com/v2/magicwords",
    );
    await this.api.loadApiData();
  }

  /**
   * start game and add menu scene
   */
  async start(): Promise<void> {
    this.updateTicker();
    await this.switchScene(new MenuScene(this.app, this));
  }

  /**
   * onResize handler
   * @param width
   * @param height
   */
  resize(width: number, height: number) {
    this.resizeBackground(width, height);
    this.fpsMeter.position.set(10, 10);

    if (this.gameContainer.children.length > 0) {
      for (const scene of this.gameContainer.children) {
        (scene as BaseScene).resize(width, height);
      }
    }
  }

  /**
   * resize the background image and maintain aspect ratio
   * @param width
   * @param height
   */
  resizeBackground(width: number, height: number) {
    if (this.background) {
      const isPortrait = height > width;
      this.background.texture = isPortrait
        ? this.backgroundPortraitTexture
        : this.backgroundLandscapeTexture;

      const imageRatio =
        this.background.texture.width / this.background.texture.height;
      const screenRatio = width / height;

      if (screenRatio > imageRatio) {
        this.background.width = width;
        this.background.height = width / imageRatio;
      } else {
        this.background.height = height;
        this.background.width = height * imageRatio;
      }

      this.background.x = (width - this.background.width) / 2;
      this.background.y = (height - this.background.height) / 2;
    }
  }

  /**
   * Update FPS meter on update Ticker
   */
  updateTicker() {
    this.app.ticker.add(() => {
      this.fpsMeter.text = `FPS: ${Math.round(this.app.ticker.FPS)}`;
    });
  }

  /**
   * init and start new scene on scene switch
   * @param scene
   */
  async switchScene(scene: BaseScene) {
    if (this.gameContainer.children.length > 0) {
      const current = this.gameContainer.children[0] as BaseScene;
      current.stop();
      this.gameContainer.removeChildAt(0);
    }
    this.gameContainer.addChild(scene);
    await scene.init();
    scene.start();
  }
}
