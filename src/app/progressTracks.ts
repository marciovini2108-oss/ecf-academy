import { ecdLevels, ecfLevels } from "../data/learningLevels";
import type { EcdProgress, EcfProgress } from "../data/learningLevels";

export type Track = {
  module: string;
  name: string;
  href: string;
  complete: number;
  total: number;
};

export function buildTracks(
  ecfProgress: EcfProgress,
  ecdProgress: EcdProgress,
): Track[] {
  return [
    ...ecfLevels.map((level) => ({
      module: "ECF",
      name: level.name,
      href: `/ecf/trilha/${level.id}`,
      complete: (ecfProgress[level.id] ?? []).length,
      total: level.stageIds.length,
    })),
    ...ecdLevels.map((level) => ({
      module: "ECD",
      name: level.name,
      href: `/ecd/trilha/${level.id}`,
      complete: (ecdProgress[level.id] ?? []).length,
      total: level.stageIds.length,
    })),
  ];
}

export function summarizeTracks(tracks: Track[]) {
  const completedStages = tracks.reduce(
    (total, track) => total + track.complete,
    0,
  );
  const allStages = tracks.reduce((total, track) => total + track.total, 0);
  return { completedStages, allStages };
}
