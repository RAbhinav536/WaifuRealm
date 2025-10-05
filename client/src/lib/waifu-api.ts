import { WaifuPicsResponse } from "@/types/waifu";

const WAIFU_PICS_BASE_URL = "https://api.waifu.pics";

export class WaifuAPI {
  static async getRandomWaifu(): Promise<WaifuPicsResponse> {
    const response = await fetch("/api/waifu-pics/waifu");
    if (!response.ok) {
      throw new Error("Failed to fetch random waifu");
    }
    return response.json();
  }

  static async getRandomNeko(): Promise<WaifuPicsResponse> {
    const response = await fetch("/api/waifu-pics/neko");
    if (!response.ok) {
      throw new Error("Failed to fetch random neko");
    }
    return response.json();
  }

  static async getRandomType(type: string = "waifu"): Promise<WaifuPicsResponse> {
    const response = await fetch(`/api/waifu-pics/${type}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch random ${type}`);
    }
    return response.json();
  }
}

export const waifuTypes = [
  "waifu",
  "neko", 
  "shinobu",
  "megumin",
  "bully",
  "cuddle",
  "cry",
  "hug",
  "awoo",
  "kiss",
  "lick",
  "pat",
  "smug",
  "bonk",
  "yeet",
  "blush",
  "smile",
  "wave",
  "highfive",
  "handhold",
  "nom",
  "bite",
  "glomp",
  "slap",
  "kill",
  "kick",
  "happy",
  "wink",
  "poke",
  "dance",
  "cringe"
];
