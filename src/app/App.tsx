import { Suspense, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import ecdLayout from "../data/ecdLayout.json";
import ecfLayout from "../data/ecfLayout.json";
import { ecdLevels, ecfLevels } from "../data/learningLevels";
import type { EcdProgress, EcfProgress } from "../data/learningLevels";
import { AppRoutes } from "./AppRoutes";
import { GlobalSearch } from "./GlobalSearch";
import { Icon } from "./icons";
import { Sidebar } from "./Sidebar";
import { useDocumentMetadata, useScrollToHash } from "./pageEffects";
import { useSavedPages } from "./savedPages";
import { usePersistentProgress } from "./usePersistentProgress";
import { useSidebarState } from "./useSidebarState";
import { useTheme } from "./useTheme";
import { BackButton, trackInternalHistory } from "./BackButton";

function TopBarActions({
  moduleId,
  canFavorite,
  isFavorite,
  onToggleFavorite,
  theme,
  onToggleTheme,
}: {
  moduleId: "ecf" | "ecd";
  canFavorite: boolean;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}) {
  const layout = moduleId === "ecf" ? ecfLayout : ecdLayout;
  return (
    <div className="topbar-actions">
      <Link
        className="topbar-layout"
        to="/fontes"
        title="Leiaute e ano-calendário de referência. Abrir fontes e verificações."
      >
        {moduleId.toUpperCase()} · Leiaute {layout.version} · AC{" "}
        {layout.calendarYear}
      </Link>
      {canFavorite && (
        <button
          className="topbar-button"
          type="button"
          aria-pressed={isFavorite}
          onClick={onToggleFavorite}
        >
          <Icon name="star" size={18} className={isFavorite ? "is-filled" : ""} />
          <span className="topbar-button-label">
            {isFavorite ? "Salvo nos favoritos" : "Salvar nos favoritos"}
          </span>
        </button>
      )}
      <button
        className="topbar-button topbar-icon-button"
        type="button"
        onClick={onToggleTheme}
        aria-label={
          theme === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro"
        }
      >
        <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
      </button>
    </div>
  );
}

export default function App() {
  const [ecdProgress, setEcdProgress, ecdProgressError] =
    usePersistentProgress<EcdProgress>(
      "ecf-academy-ecd-progress-v1",
      {},
      ecdLevels,
    );
  const [ecfProgress, setEcfProgress, ecfProgressError] =
    usePersistentProgress<EcfProgress>(
      "ecf-academy-ecf-progress-v1",
      {},
      ecfLevels,
    );
  const { pathname, search, hash } = useLocation();
  useDocumentMetadata(pathname);
  useScrollToHash(pathname, hash);
  useEffect(() => {
    trackInternalHistory(`${pathname}${search}${hash}`);
  }, [pathname, search, hash]);
  const sidebar = useSidebarState(pathname);
  const { theme, toggleTheme } = useTheme();
  const {
    savedPages,
    savedPagesError,
    toggleCurrentFavorite,
    removeFavorite,
    canFavoriteCurrentPage,
    currentPageIsFavorite,
  } = useSavedPages(pathname);

  const storageErrors = [
    ecdProgressError,
    ecfProgressError,
    savedPagesError,
  ].filter(Boolean);

  return (
    <div
      className={`app-shell${sidebar.collapsed ? " collapsed" : ""}${sidebar.mobileMenuOpen ? " mobile-nav-open" : ""}`}
    >
      <a className="skip-link" href="#main-content">
        Pular para o conteúdo principal
      </a>
      <Sidebar sidebar={sidebar} />
      <div className="app-column">
        <header className="topbar">
          <GlobalSearch />
          <TopBarActions
            moduleId={sidebar.activeModule}
            canFavorite={canFavoriteCurrentPage}
            isFavorite={currentPageIsFavorite}
            onToggleFavorite={toggleCurrentFavorite}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
        </header>
        <main id="main-content" tabIndex={-1}>
          <BackButton />
          {storageErrors.length > 0 && (
            <p className="progress-storage-warning" role="status">
              {storageErrors.join(" ")}
            </p>
          )}
          <Suspense
            fallback={
              <p className="route-loading" role="status">
                Carregando conteúdo…
              </p>
            }
          >
            <AppRoutes
              ecfProgress={ecfProgress}
              ecdProgress={ecdProgress}
              setEcfProgress={setEcfProgress}
              setEcdProgress={setEcdProgress}
              recentPages={savedPages.recent}
              favoritePages={savedPages.favorites}
              onRemoveFavorite={removeFavorite}
            />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
