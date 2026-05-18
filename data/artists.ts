import { generatedArtists } from "./artists.generated";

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

export const promptTemplate = "远处是山，近处是深林和小溪，{artist}风格的一幅画";

export const artists = generatedArtists;

export const movementFilters: MovementFilter[] = [
  { value: "All", label: "全部" },
  ...Array.from(new Map(artists.map((artist) => [artist.movement, artist.movementZh])).entries()).map(
    ([value, label]) => ({ value, label })
  )
];

export function getPrompt(artistName: string) {
  return promptTemplate.replace("{artist}", artistName);
}
