import { Application, Assets, Container, Graphics, Texture } from "pixi.js";
import gsap from "gsap";
import { BaseScene } from "../BaseScene.ts";
import { Game } from "../../Game.ts";
import { DialogueLine } from "../../utils/types.ts";
import { Avatar } from "./Avatar.ts";
import { TextManager } from "./TextManager.ts";

export class MagicWordsScene extends BaseScene {
  private readonly dialogueContainer = new Container();
  private readonly dialogueLineContainer = new Container();
  private readonly avatarContainer = new Container();
  private readonly textManager: TextManager;
  private dialogueBg = new Graphics();
  private avatarMap = new Map<string, Avatar>();
  private avatarSize = 80;
  private positionOffset = 15;
  private currentLine: DialogueLine | null = null;

  constructor(app: Application, game: Game) {
    super(app, game);
    this.textManager = new TextManager(this.game.api);

    this.createBackground();
    this.createSceneTitle("Magic Words");

    this.dialogueContainer.addChild(this.dialogueBg);
    this.dialogueContainer.addChild(this.avatarContainer);
    this.dialogueContainer.addChild(this.textManager.getContainer());
    this.addChild(this.dialogueContainer);

    this.resize(app.screen.width, app.screen.height);
  }

  async init(): Promise<void> {
    await this.loadAvatars();
  }

  private async loadAvatars(): Promise<void> {
    for (const avatarData of this.game.api.data.avatars) {
      const texture = this.game.api.getTexture(avatarData.url);
      if (texture) {
        const avatar: Avatar = new Avatar(
          texture,
          avatarData.name,
          this.avatarSize,
        );
        this.avatarMap.set(avatarData.name, avatar);
      }
    }
  }

  private redrawDialogueBg(sceneBackgroundWidth: number, height: number) {
    const bgWidth = sceneBackgroundWidth * 0.9;
    // Use any avatar's total height — they're all the same size
    const avatarTotalHeight =
      this.avatarMap.values().next().value?.getTotalHeight() ??
      this.avatarSize + 30;

    const bgHeight = Math.max(
      avatarTotalHeight + 30, // avatar sprite + name label + padding
      height * 0.28,
    );
    this.dialogueBg
      .clear()
      .roundRect(0, 0, bgWidth, bgHeight, 20)
      .fill(0xf1ecd9);
  }

  async start() {
    const timeline = gsap.timeline();
    for (const line of this.game.api.data.dialogue) {
      this.currentLine = line;
      if (this.textManager.getContainer().children.length > 0) {
        await this.hideDialogueLine(timeline, 5);
        this.textManager.clear();
        this.avatarContainer.removeChildren();
      }

      const avatar = this.avatarMap.get(line.name);
      if (avatar) this.avatarContainer.addChild(avatar);

      await this.textManager.createLine(line.text, this.loadTexture.bind(this));
      this.positionLineElements(line);
      await this.showDialogueLine(timeline);
    }
  }

  private positionLineElements(line: DialogueLine) {
    const bgWidth = this.dialogueBg.width;
    const avatarData = this.game.api.data.avatars.find(
      (avatar) => avatar.name === line.name,
    );
    const isPositionedLeft = avatarData?.position === "left";

    this.avatarContainer.position.set(
      isPositionedLeft
        ? this.positionOffset
        : bgWidth - this.avatarSize - this.positionOffset,
      this.positionOffset,
    );
    const lineX = isPositionedLeft
      ? this.avatarSize + this.positionOffset
      : this.positionOffset * 2;
    this.textManager.positionContainer(lineX, this.height * 0.05);
  }

  async hideDialogueLine(timeline: gsap.core.Timeline, delay: number) {
    await timeline.to([this.dialogueLineContainer, this.avatarContainer], {
      alpha: 0,
      duration: 0.5,
      delay: delay,
    });
  }

  async showDialogueLine(timeline: gsap.core.Timeline, delay: number = 0) {
    await timeline.to([this.dialogueLineContainer, this.avatarContainer], {
      alpha: 1,
      duration: 0.5,
      delay: delay,
    });
  }

  async loadTexture(url: string): Promise<Texture | undefined> {
    let texture: Texture | undefined;
    try {
      texture = await this.loadWithTimeout(url);
    } catch {
      console.error("Failed to load texture");
    }
    return texture;
  }

  async loadWithTimeout<T>(url: string, timeoutMs = 5000): Promise<T> {
    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Asset load timeout")), timeoutMs),
    );

    return Promise.race([
      Assets.load({
        src: url,
        parser: "loadTextures",
      }),
      timeout,
    ]);
  }

  resize(width: number, height: number) {
    super.resize(width, height);
    this.avatarSize = width * 0.18;
    this.avatarMap.forEach((avatar) => avatar.resize(this.avatarSize));
    const sceneBgWidth = width * 0.85;
    this.redrawDialogueBg(sceneBgWidth, height);

    // maxWidth = dialogue bg width minus avatar minus padding
    const fontSize = this.calcFontSize(width);
    this.textManager.resize(
      this.dialogueBg.width - this.avatarSize - 60,
      fontSize,
    );
    // Re-render current line at new font size and maxWidth
    this.textManager.rerender(this.loadTexture.bind(this));
    if (this.currentLine) {
      this.positionLineElements(this.currentLine);
    }

    const titleBottom = this.sceneTitle
      ? this.sceneTitle.y + this.sceneTitle.height / 2 + 10
      : 0;

    this.dialogueContainer.pivot.set(this.dialogueContainer.width / 2, 0);
    this.dialogueContainer.position.set(width / 2, titleBottom);
  }

  private calcFontSize(size: number): number {
    return Math.max(12, Math.min(size * 0.05, 16));
  }
}
