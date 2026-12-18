import {
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

type ProgressLevel = {
  id: string;
  stageIds: string[];
};

type StoredProgressState<T> = {
  value: T;
  error: string | null;
  dirty: boolean;
};

export function isProgressMap<T extends object>(
  value: unknown,
  levels: readonly ProgressLevel[],
): value is T {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return false;

  const entries = Object.entries(value);
  return entries.every(([levelId, stageIds]) => {
    const level = levels.find((candidate) => candidate.id === levelId);
    if (
      !level ||
      !Array.isArray(stageIds) ||
      !stageIds.every(
        (stageId) =>
          typeof stageId === "string" && level.stageIds.includes(stageId),
      )
    )
      return false;
    return new Set(stageIds).size === stageIds.length;
  });
}

export function usePersistentProgress<T extends object>(
  key: string,
  fallback: T,
  levels: readonly ProgressLevel[],
): [T, Dispatch<SetStateAction<T>>, string | null] {
  const [state, setState] = useState<StoredProgressState<T>>(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (!saved) return { value: fallback, error: null, dirty: false };
      const parsed: unknown = JSON.parse(saved);
      if (!isProgressMap<T>(parsed, levels)) {
        return {
          value: fallback,
          error:
            "O progresso salvo tem formato inválido; ele não foi carregado.",
          dirty: false,
        };
      }
      return { value: parsed, error: null, dirty: false };
    } catch (error) {
      const message =
        error instanceof SyntaxError
          ? "O progresso salvo não pôde ser lido. Ele será preservado até você registrar uma nova etapa."
          : "O navegador bloqueou o acesso ao progresso salvo. O progresso desta visita continua disponível.";
      return { value: fallback, error: message, dirty: false };
    }
  });

  const setProgress: Dispatch<SetStateAction<T>> = (action) => {
    setState((previous) => ({
      value: typeof action === "function" ? action(previous.value) : action,
      error: null,
      dirty: true,
    }));
  };

  useEffect(() => {
    if (!state.dirty) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(state.value));
    } catch {
      const message =
        "O navegador não conseguiu salvar o progresso; ele permanece disponível apenas nesta visita.";
      setState((previous) =>
        previous.error === message ? previous : { ...previous, error: message },
      );
    }
  }, [key, state]);

  return [state.value, setProgress, state.error];
}
