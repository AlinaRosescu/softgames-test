import { Container, Sprite, Texture, Text } from "pixi.js";

export class Avatar extends Container {
  private readonly sprite: Sprite;
  private readonly nameLabel: Text;

  constructor(texture: Texture, name: string, size: number) {
    super();
    this.sprite = new Sprite(texture);
    this.sprite.width = size;
    this.sprite.height = size;

    this.nameLabel = new Text({
      text: name,
      style: {
        fontFamily: "Arial",
        fontSize: this.calcFontSize(size),
        fill: 0x1b2234,
      },
    });
    this.nameLabel.anchor.set(0.5, 0);
    this.addChild(this.sprite);
    this.addChild(this.nameLabel);
    this.layoutLabel();
  }

  private layoutLabel() {
    this.nameLabel.position.set(this.sprite.width / 2, this.sprite.height + 4);
  }

  resize(size: number) {
    this.sprite.width = size;
    this.sprite.height = size;
    this.nameLabel.style.fontSize = this.calcFontSize(size);
    this.layoutLabel();
  }

  private calcFontSize(size: number): number {
    return Math.max(10, Math.min(size * 0.16, 25));
  }

  getTotalHeight(): number {
    return this.sprite.height + 4 + this.nameLabel.height;
  }
}
