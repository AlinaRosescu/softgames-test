import { Container, Graphics, Text } from "pixi.js";

export class SceneTitle extends Container {
  private readonly title: Text;
  private readonly background: Graphics = new Graphics();

  constructor(titleText: string, parentWidth: number) {
    super();
    this.title = this.createTitle(titleText);
    this.createBackground();

    this.title.anchor.set(0.5);

    this.addChild(this.title);
    this.resize(parentWidth);
  }

  createBackground() {
    this.background
      .clear()
      .roundRect(0, 0, this.title.width * 1.5, this.title.height * 1.5, 20)
      .fill(0x1b2234)
      .stroke({
        width: 7,
        color: 0xaf1c77,
        alignment: 1,
        alpha: 0.5,
      });

    this.addChild(this.background);
  }

  /**
   * @param titleText
   */
  createTitle(titleText: string) {
    return new Text({
      text: titleText,
      style: {
        fontSize: 36,
        fill: 0xf6efdf,
        fontFamily: "Arial",
        fontWeight: "bold",
      },
    });
  }

  resize(width: number) {
    // Scale font size relative to parent width
    this.title.style.fontSize = Math.max(14, Math.min(width * 0.045, 48));

    // Just scale the background to match the new text size
    this.background.width = this.title.width * 1.5;
    this.background.height = this.title.height * 1.5;

    // Force text to re-measure before redrawing background
    this.title.position.set(
      this.background.width / 2,
      this.background.height / 2,
    );
  }
}
