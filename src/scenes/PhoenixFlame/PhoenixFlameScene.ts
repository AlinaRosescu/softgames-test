import { Application, Container, Graphics, Texture, Ticker } from "pixi.js";
import { BaseScene } from "../BaseScene.ts";
import { Game } from "../../Game.ts";
import { FlameParticle } from "./FlameParticle.ts";

/**
 Scene for Phoenix Flame game
 */
export class PhoenixFlameScene extends BaseScene {
  private particles: Array<FlameParticle> = [];
  private readonly container = new Container();
  private maxParticles: number = 10;
  private readonly BASE_PARTICLE_SIZE = 32;
  private tickerCallback: ((ticker: Ticker) => void) | null = null;

  constructor(app: Application, game: Game) {
    super(app, game);
    this.createBackground();
    this.createSceneTitle("Phoenix Flame");
    this.addChild(this.container);
  }

  async init() {
    this.createParticles();
    this.resize(this.app.screen.width, this.app.screen.height);
  }

  createParticles() {
    const flame: Graphics = new Graphics();
    flame.circle(
      this.BASE_PARTICLE_SIZE,
      this.BASE_PARTICLE_SIZE,
      this.BASE_PARTICLE_SIZE,
    );
    flame.fill({ color: 0xffffff, alpha: 1 });
    const texture: Texture = this.app.renderer.generateTexture(flame);

    for (let i = 0; i < this.maxParticles; i++) {
      const particle: FlameParticle = new FlameParticle(texture);
      particle.reset(0, 0, true); // randomize on first spawn only
      this.container.addChild(particle);
      this.particles.push(particle);
    }
  }

  start() {
    this.tickerCallback = (ticker: Ticker) => {
      for (const particle of this.particles) {
        particle.update(ticker.deltaTime, 0, 0);
      }
    };
    this.app.ticker.add(this.tickerCallback);
  }

  stop() {
    if (this.tickerCallback) {
      this.app.ticker.remove(this.tickerCallback);
      this.tickerCallback = null;
    }
  }

  resize(width: number, height: number) {
    super.resize(width, height);

    // Scale container relative to screen width
    const targetSize = width * 0.09;
    const scale = targetSize / (this.BASE_PARTICLE_SIZE * 2);
    this.container.scale.set(scale);

    const titleBottom = this.sceneTitle
      ? this.sceneTitle.y + this.sceneTitle.height / 2 + 10
      : 0;
    this.container.position.set(
      this.width / 2 + this.BASE_PARTICLE_SIZE / 2,
      this.height / 2 + titleBottom,
    );
  }
}
