import { useLocation, useNavigate } from "react-router-dom";

const internalHistoryKey = "ecf-academy-internal-history-v1";

function readHistory(): string[] {
  try {
    const value = window.sessionStorage.getItem(internalHistoryKey);
    const parsed = value ? (JSON.parse(value) as unknown) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function sectionFallback(pathname: string): string {
  if (pathname.startsWith("/ecf")) return "/ecf";
  if (pathname.startsWith("/ecd")) return "/ecd";
  if (pathname.startsWith("/simulador")) return "/simuladores";
  if (pathname.startsWith("/exercicios")) return "/jornadas";
  if (pathname.startsWith("/linha-do-tempo")) return "/jornadas";
  if (pathname.startsWith("/central-de-erros") || pathname.startsWith("/temas-fiscais")) {
    return "/";
  }
  return "/";
}

export function BackButton() {
  const location = useLocation();
  const navigate = useNavigate();
  const history = readHistory();
  const current = `${location.pathname}${location.search}${location.hash}`;
  const previous = [...history].reverse().find(
    (item) => item !== current && item !== "/" && item.startsWith("/"),
  );

  function goBack() {
    if (previous) {
      void navigate(previous);
      return;
    }
    void navigate(sectionFallback(location.pathname));
  }

  if (location.pathname === "/" && location.hash === "") return null;

  return (
    <button
      type="button"
      className="back-button"
      onClick={goBack}
      aria-label="Voltar à página anterior"
    >
      <span aria-hidden="true">←</span>
      Voltar
    </button>
  );
}

export function trackInternalHistory(path: string) {
  const history = readHistory();
  const last = history.at(-1);
  if (last === path) return;
  const next = [...history, path].slice(-20);
  try {
    window.sessionStorage.setItem(internalHistoryKey, JSON.stringify(next));
  } catch {
    // Navigation remains functional if session storage is unavailable.
  }
}
