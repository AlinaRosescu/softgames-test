import { Sprite, Texture } from "pixi.js";

export class FlameParticle extends Sprite {
  private life: number = 1.0;
  private decay: number = 0;
  private speedX: number = 0;
  private speedY: number = 0;

  constructor(texture: Texture) {
    super(texture);
    this.anchor.set(0.5);
    this.blendMode = "add";
    this.reset(0, 0);
  }

  reset(xStartPos: number, yStartPos: number, randomizeLife = false) {
    this.life = randomizeLife ? Math.random() : 1.0;
    this.decay = 0.01 + Math.random() * 0.02;
    this.x = xStartPos + (Math.random() - 0.5) * 10;
    this.y = yStartPos;
    this.speedY = 2 + Math.random() * 4;
    this.speedX = (Math.random() - 0.5) * 4;
    this.scale.set(0.5);
    this.tint = 0xffffff;
  }

  update(delta: number, xStartPos: number, yStartPos: number) {
    this.life -= this.decay * delta;
    this.y -= this.speedY * delta;
    this.x += (this.speedX + Math.sin(this.y * 0.1)) * delta;

    if (this.life > 0.8) this.tint = 0xffffaa;
    else if (this.life > 0.5) this.tint = 0xffcc00;
    else if (this.life > 0.2) this.tint = 0xff4400;
    else this.tint = 0xaa0000;

    this.alpha = this.life;
    this.scale.set(this.life * 2);

    // if (this.life < 0.3) this.tint = 0xff0000;

    if (this.life <= 0) {
      this.reset(xStartPos, yStartPos);
    }
  }
}
