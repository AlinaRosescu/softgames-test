import { AvatarData, EmojiData, MagicWordsApiData } from "../../utils/types.ts";
import { Assets, Texture } from "pixi.js";

export class MagicWordsApi {
  private readonly apiEndpoint: string;
  public data!: MagicWordsApiData;
  private textureCache = new Map<string, Texture>();

  constructor(apiEndpoint: string) {
    this.apiEndpoint = apiEndpoint;
  }

  async loadApiData(): Promise<MagicWordsApiData> {
    const res = await fetch(this.apiEndpoint);
    if (!res.ok) throw new Error(`API fetch failed: ${res.status}`);
    this.data = await res.json();
    await this.preloadTextures();

    return this.data;
  }

  private async preloadTextures(): Promise<void> {
    const urls = [
      ...this.data.avatars.map((avatar: AvatarData) => avatar.url),
      ...this.data.emojies.map((emoji: EmojiData) => emoji.url),
    ];

    await Promise.allSettled(
      urls.map(async (url) => {
        try {
          const texture = await Assets.load({
            src: url,
            parser: "loadTextures",
          });
          this.textureCache.set(url, texture);
        } catch {
          console.warn(`Failed to preload texture: ${url}`);
        }
      }),
    );
  }

  getTexture(url: string): Texture | undefined {
    return this.textureCache.get(url);
  }
}
