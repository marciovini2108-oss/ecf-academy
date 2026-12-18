import { useEffect, useState } from "react";
import type { FilingModule } from "./recordBlockNames";

export type ManualField = {
  number: number;
  code: string;
  description: string;
  required: boolean | null;
};

export type ManualRule = {
  code: string;
  description: string;
};

export type ManualRecordGuidance = {
  block: string;
  name: string;
  purpose: string;
  hierarchy: string | null;
  occurrence: string | null;
  keyFields: string;
  fields: ManualField[];
  validationRules: ManualRule[];
  relatedRecordCodes: string[];
  example: string | null;
  observation: string | null;
  sourceUrl: string;
};

export type RecordGuidanceBundle = {
  records: Record<string, ManualRecordGuidance>;
};

export type RecordGuidanceState =
  | { status: "loading"; key: string }
  | { status: "loaded"; key: string; guidance: RecordGuidanceBundle }
  | { status: "error"; key: string };

const guidanceLoaders = import.meta.glob<{ default: RecordGuidanceBundle }>(
  "./recordGuidance/*.json",
);
type GuidanceLoader = (typeof guidanceLoaders)[string];
const guidanceCache = new Map<string, Promise<RecordGuidanceBundle>>();

function getLoader(moduleId: FilingModule, blockCode: string) {
  const path = `./recordGuidance/${moduleId}-${blockCode}.json`;
  const loader = guidanceLoaders[path] as GuidanceLoader | undefined;
  if (!loader) throw new Error(`Manual guidance chunk is missing: ${path}`);
  return loader;
}

async function loadGuidance(
  moduleId: FilingModule,
  blockCode?: string,
): Promise<RecordGuidanceBundle> {
  if (blockCode !== undefined) {
    if (!blockCode) return { records: {} };
    return (await getLoader(moduleId, blockCode)()).default;
  }

  const modulePrefix = `./recordGuidance/${moduleId}-`;
  const loaders = Object.entries(guidanceLoaders)
    .filter(([path]) => path.startsWith(modulePrefix))
    .map(([, loader]) => loader);

  if (loaders.length === 0)
    throw new Error(`No manual guidance chunks found for ${moduleId}`);

  const chunks = await Promise.all(
    loaders.map(async (loader) => (await loader()).default),
  );
  return {
    records: Object.assign(
      {},
      ...chunks.map((chunk) => chunk.records),
    ) as RecordGuidanceBundle["records"],
  };
}

function requestGuidance(moduleId: FilingModule, blockCode?: string) {
  const cacheKey = `${moduleId}:${blockCode ?? "*"}`;
  const cached = guidanceCache.get(cacheKey);
  if (cached) return cached;

  const request = loadGuidance(moduleId, blockCode).catch((error: unknown) => {
    guidanceCache.delete(cacheKey);
    throw error;
  });
  guidanceCache.set(cacheKey, request);
  return request;
}

export function useRecordGuidance(
  moduleId: FilingModule,
  blockCode?: string,
): RecordGuidanceState {
  const key = `${moduleId}:${blockCode ?? "*"}`;
  const [state, setState] = useState<RecordGuidanceState>({
    status: "loading",
    key,
  });

  useEffect(() => {
    let active = true;
    setState({ status: "loading", key });
    void requestGuidance(moduleId, blockCode).then(
      (guidance) => {
        if (active) setState({ status: "loaded", key, guidance });
      },
      (error: unknown) => {
        if (active) setState({ status: "error", key });
        console.error(
          `Unable to load ${moduleId.toUpperCase()} manual guidance`,
          error,
        );
      },
    );

    return () => {
      active = false;
    };
  }, [blockCode, key, moduleId]);

  return state.key === key ? state : { status: "loading", key };
}
