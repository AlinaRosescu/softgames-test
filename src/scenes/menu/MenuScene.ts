import { Application } from "pixi.js";
import { AceOfShadowsScene } from "../AceOfShadows/AceOfShadowsScene.ts";
import { MagicWordsScene } from "../MagicWords/MagicWordsScene.ts";
import { PhoenixFlameScene } from "../PhoenixFlame/PhoenixFlameScene.ts";
import { Button } from "../../ui/Button.ts";
import { BaseScene } from "../BaseScene.ts";
import { Game } from "../../Game.ts";

/**
 * Main menu scene
 */
export class MenuScene extends BaseScene {
  private buttons: Array<Button> = [];

  constructor(app: Application, game: Game) {
    super(app, game);
  }

  /**
   * init scene
   */
  async init() {
    this.createMenu(this.app);
  }

  /**
   * create main menu buttons
   * @param app
   */
  createMenu(app: Application) {
    const btnWidth = app.screen.width * 0.5;
    const btnHeight = app.screen.height * 0.1;
    const buttons = [
      {
        name: "Ace of Shadows",
        onClick: () => {
          this.game.switchScene(new AceOfShadowsScene(app, this.game));
        },
      },
      {
        name: "Magic Words",
        onClick: () => {
          this.game.switchScene(new MagicWordsScene(app, this.game));
        },
      },
      {
        name: "Phoenix Flame",
        onClick: () => {
          this.game.switchScene(new PhoenixFlameScene(app, this.game));
        },
      },
    ];

    buttons.forEach((buttonData) => {
      const button: Button = new Button(
        buttonData.name,
        buttonData.onClick,
        btnWidth,
        btnHeight,
      );
      this.buttons.push(button);
      this.addChild(button);
    });

    this.layoutButtons();
    this.positionMenu(app.screen.width, app.screen.height);
  }

  /**
   * position buttons
   * @private
   */
  private layoutButtons() {
    const gap = this.app.screen.height * 0.02;
    let yPos = 0;
    this.buttons.forEach((button) => {
      button.x = 0;
      button.y = yPos;
      yPos += button.height + gap;
    });

    // Center the whole button group vertically
    this.pivot.set(0, (yPos - gap) / 2);
  }

  /**
   * position menu container to the window width and height
   * @param width
   * @param height
   */
  positionMenu(width: number, height: number) {
    const isPortrait: boolean = height > width;
    this.position.set(
      width / 2,
      height - (isPortrait ? height * 0.4 : height * 0.2),
    );
  }

  resize(width: number, height: number) {
    super.resize(width, height);

    const btnWidth = width * 0.5;
    const btnHeight = height * 0.1;

    this.buttons.forEach((button) => button.resize(btnWidth, btnHeight));
    this.layoutButtons();
    this.positionMenu(width, height);
  }
}
