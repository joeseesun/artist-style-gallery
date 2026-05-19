import { generatedArtists } from "./artists.generated";
export { getPrompt, siteConfig } from "./site-config";
import { siteConfig } from "./site-config";

export type Artist = {
  id: string;
  name: string;
  chineseName: string;
  displayName: string;
  movement: string;
  movementZh: string;
  sourceOrder: number;
  sourceCategory: string;
  sourceCategoryZh: string;
  cue: string;
  image: string;
};

export type MovementFilter = {
  value: string;
  label: string;
};

export const promptTemplate = siteConfig.promptTemplate;

export const artists = generatedArtists;

export const movementFilters: MovementFilter[] = [
  { value: "All", label: "全部" },
  ...Array.from(new Map(artists.map((artist) => [artist.movement, artist.movementZh])).entries()).map(
    ([value, label]) => ({ value, label })
  )
];
