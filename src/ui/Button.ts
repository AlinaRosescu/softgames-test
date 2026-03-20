import { Container, Text, Graphics } from "pixi.js";

export class Button extends Container {
  private text: Text;
  private background: Graphics;
  private btnWidth: number;
  private btnHeight: number;

  constructor(
    name: string,
    onClick: () => void,
    btnWidth = 400,
    btnHeight = 80,
  ) {
    super();
    this.btnWidth = btnWidth;
    this.btnHeight = btnHeight;

    this.background = new Graphics();
    this.text = new Text({
      text: name,
      style: {
        fontSize: Math.max(14, btnHeight * 0.3),
        fill: 0xf6efdf,
        fontFamily: "Arial",
        fontWeight: "bold",
      },
    });
    this.text.anchor.set(0.5);

    this.addChild(this.background);
    this.addChild(this.text);
    this.addHandlers(onClick);
    this.draw();
  }

  draw() {
    this.background.clear();
    this.background.roundRect(0, 0, this.btnWidth, this.btnHeight, 10);
    this.background.fill(0x1b2234);
    this.background.stroke({ width: 7, color: 0xaf1c77, alpha: 0.5 });

    this.text.position.set(this.btnWidth / 2, this.btnHeight / 2);
    this.pivot.set(this.btnWidth / 2, this.btnHeight / 2);
  }

  /**
   * add click event handlers
   * @param onClick
   */
  addHandlers(onClick: () => void) {
    this.cursor = "pointer";
    this.eventMode = "static";
    this.on("pointerdown", onClick);
    this.on("pointerover", this.onPointerOver.bind(this));
    this.on("pointerout", this.onPointerOut.bind(this));
  }

  private onPointerOver() {
    this.scale.set(1.02);
  }

  private onPointerOut() {
    this.scale.set(1.0);
  }

  resize(width: number, height: number) {
    this.btnWidth = width;
    this.btnHeight = height;
    this.text.style.fontSize = Math.max(14, height * 0.3);
    this.draw();
  }
}
