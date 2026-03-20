import { Container, Sprite, Texture, Text } from "pixi.js";
import { MagicWordsApi } from "./MagicWordsApi.ts";

/**
 * Manager class for dialogue line text
 */
export class TextManager {
  private readonly container = new Container();
  private api: MagicWordsApi;
  private maxWidth: number = 0;
  private lineHeight: number = 24;
  private fontSize: number = 16;
  private currentText: string = "";

  constructor(api: MagicWordsApi) {
    this.api = api;
  }

  getContainer() {
    return this.container;
  }

  clear() {
    this.container.removeChildren();
  }

  resize(maxWidth: number, fontSize: number) {
    this.maxWidth = maxWidth;
    this.fontSize = fontSize;
    this.lineHeight = fontSize * 1.5;
  }

  async createLine(
    text: string,
    loadTexture: (url: string) => Promise<Texture | undefined>,
  ) {
    this.currentText = text; // store for re-render on resize
    await this.renderLine(text, loadTexture);
  }

  private async renderLine(
    text: string,
    loadTexture: (url: string) => Promise<Texture | undefined>,
  ) {
    this.clear();
    const splitText = text.split(/({\w+})/g);
    let xPos = 0;
    let yPos = 0;

    for (const text of splitText) {
      const emoji = this.api.data.emojies.find(
        (emojiData) => emojiData.name === text.replace(/[{}]/g, ""),
      );

      if (emoji) {
        const texture = await loadTexture(emoji.url);
        if (!texture) continue;
        const sprite = new Sprite(texture);
        sprite.scale.set(0.2);

        if (xPos + sprite.width > this.maxWidth && xPos > 0) {
          xPos = 0;
          yPos += this.lineHeight;
        }
        sprite.position.set(xPos, yPos);
        this.container.addChild(sprite);
        xPos += sprite.width;
      } else {
        // Word wrap plain text
        const words = text.split(" ").filter(Boolean);
        for (const word of words) {
          const wordText = this.createText(word + " ");

          if (xPos + wordText.width > this.maxWidth && xPos > 0) {
            xPos = 0;
            yPos += this.lineHeight;
          }
          wordText.position.set(xPos, yPos);
          this.container.addChild(wordText);
          xPos += wordText.width;
        }
      }
    }
  }

  private createText(text: string): Text {
    return new Text({
      text,
      style: {
        fontFamily: "Arial",
        fontSize: this.fontSize,
        fill: 0x1b2234,
      },
    });
  }

  async rerender(loadTexture: (url: string) => Promise<Texture | undefined>) {
    if (!this.currentText) return;
    await this.renderLine(this.currentText, loadTexture);
  }

  positionContainer(x: number, y: number) {
    this.container.position.set(x, y);
  }
}
