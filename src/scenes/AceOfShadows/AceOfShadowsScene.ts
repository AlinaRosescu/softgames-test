import { Application, Container, Graphics, Texture } from "pixi.js";
import { BaseScene } from "../BaseScene.ts";
import { Game } from "../../Game.ts";
import { Card } from "./Card.ts";
import gsap from "gsap";

/**
 * Scene for Ace of Shadows game
 */
export class AceOfShadowsScene extends BaseScene {
  private readonly container = new Container();
  private stack: Array<Card> = [];
  private newStack: Array<Card> = [];
  private cardYDistance: number = 2.5;
  private cardWidth: number = 80;
  private cardHeight: number = 120;
  private cardRadius: number = 8;

  constructor(app: Application, game: Game) {
    super(app, game);
    this.cardWidth = app.screen.width * 0.09;
    this.cardHeight = app.screen.width * 0.12;
    this.container.sortableChildren = true;
    this.createBackground();
    this.createSceneTitle("Ace Of Shadows");

    this.addChild(this.container);
  }

  async init() {
    this.createCards();
    this.resize(this.app.screen.width, this.app.screen.height);
  }

  createCards(): void {
    const cardTexture: Texture = this.createTexture();
    for (let i = 0; i < 144; i++) {
      const sprite = new Card(cardTexture);
      sprite.position.set(0, i * this.cardYDistance);
      this.stack.unshift(sprite);
      this.container.addChild(sprite);
    }
  }

  createTexture(): Texture {
    const cardGraphic = new Graphics()
      .roundRect(0, 0, this.cardWidth, this.cardHeight, this.cardRadius)
      .fill(0xeeebd9)
      .stroke({ width: 2, color: 0x000000 });

    return this.app.renderer.generateTexture(cardGraphic);
  }

  start() {
    this.animateCards();
  }

  animateCards() {
    const isPortrait = this.app.screen.height > this.app.screen.width;
    const targetX = isPortrait ? this.width * 0.4 : this.width * 0.5;

    this.stack.forEach((card, i) => {
      gsap.delayedCall(i, () => {
        card.moveTo(targetX, i * 3, 2, () => {
          card.zIndex = -1;
          this.newStack.push(card);
          this.container.sortChildren();
          if (this.newStack.length === this.stack.length) {
            this.cycleBack();
          }
        });
      });
    });
  }

  private cycleBack() {
    this.newStack.forEach((card, i) => {
      card.reset(0, i);
    });
    this.newStack = [];
    this.animateCards(); // restart
  }

  resize(width: number, height: number) {
    super.resize(width, height);
    const isPortrait = height > width;

    const targetCardWidth = isPortrait
      ? width * 0.11
      : Math.max(width * 0.1, 50);

    const scale = targetCardWidth / this.cardWidth;
    this.container.scale.set(scale);

    // Reposition container below title
    const titleBottom = this.sceneTitle
      ? this.sceneTitle.y + this.sceneTitle.height / 2
      : 0;
    this.container.position.set(
      isPortrait ? width * 0.15 : width * 0.2,
      titleBottom,
    );
  }
}
