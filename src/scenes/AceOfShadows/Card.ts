import { Sprite, Texture } from "pixi.js";
import gsap from "gsap";

/**
 * Basic card sprite used by Ace of Shadows game.
 */
export class Card extends Sprite {
  /**
   * @param texture to attach to the sprite
   */
  constructor(texture: Texture) {
    super(texture);
  }

  /**
   * Move card to new stack position
   */
  moveTo(x: number, y: number, duration: number, onComplete?: () => void) {
    gsap.to(this, {
      x,
      y,
      duration,
      onComplete,
    });
  }

  /**
   * Reset card to stack position
   */
  reset(x: number, index: number) {
    this.x = x;
    this.y = index * 2.5;
    this.zIndex = index;
  }
}
