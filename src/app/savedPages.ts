import { useEffect, useState } from "react";
import { getPageTitle } from "./pageTitle";

export type SavedPage = { href: string; title: string };
type SavedPageStore = { recent: SavedPage[]; favorites: SavedPage[] };

function isSavedPageList(value: unknown): value is SavedPage[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as SavedPage).href === "string" &&
        typeof (item as SavedPage).title === "string",
    )
  );
}

function isSavedPageStore(value: unknown): value is SavedPageStore {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    "recent" in value &&
    "favorites" in value &&
    isSavedPageList(value.recent) &&
    isSavedPageList(value.favorites)
  );
}

function readSavedPages(): { pages: SavedPageStore; error: string | null } {
  try {
    const saved = window.localStorage.getItem(
      "ecf-academy-personal-library-v1",
    );
    if (!saved) return { pages: { recent: [], favorites: [] }, error: null };
    const parsed: unknown = JSON.parse(saved);
    if (!isSavedPageStore(parsed)) {
      return {
        pages: { recent: [], favorites: [] },
        error:
          "O histórico e os favoritos salvos têm formato inválido; não foram carregados.",
      };
    }
    return { pages: parsed, error: null };
  } catch (error) {
    const message =
      error instanceof SyntaxError
        ? "O histórico e os favoritos salvos não puderam ser lidos."
        : "O navegador bloqueou o acesso ao histórico e aos favoritos.";
    return { pages: { recent: [], favorites: [] }, error: message };
  }
}

export function useSavedPages(pathname: string) {
  const [savedPageState] = useState(readSavedPages);
  const [savedPages, setSavedPages] = useState(savedPageState.pages);
  const [savedPagesError, setSavedPagesError] = useState(savedPageState.error);
  const [savedPagesDirty, setSavedPagesDirty] = useState(false);

  useEffect(() => {
    if (
      pathname === "/" ||
      pathname === "/progresso" ||
      pathname === "/favoritos"
    )
      return;
    const page = { href: pathname, title: getPageTitle(pathname) };
    if (
      savedPages.recent[0]?.href === pathname &&
      savedPages.recent[0]?.title === page.title
    )
      return;
    setSavedPages((previous) => ({
      ...previous,
      recent: [
        page,
        ...previous.recent.filter((item) => item.href !== pathname),
      ].slice(0, 20),
    }));
    setSavedPagesDirty(true);
  }, [pathname, savedPages.recent]);

  useEffect(() => {
    if (!savedPagesDirty) return;
    try {
      window.localStorage.setItem(
        "ecf-academy-personal-library-v1",
        JSON.stringify(savedPages),
      );
      setSavedPagesDirty(false);
      setSavedPagesError(null);
    } catch {
      setSavedPagesDirty(false);
      setSavedPagesError(
        "O navegador não conseguiu salvar o histórico e os favoritos; eles ficarão disponíveis apenas nesta visita.",
      );
    }
  }, [savedPages, savedPagesDirty]);

  function toggleCurrentFavorite() {
    const currentPage = { href: pathname, title: getPageTitle(pathname) };
    const isFavorite = savedPages.favorites.some(
      (page) => page.href === pathname,
    );
    setSavedPages((previous) => ({
      ...previous,
      favorites: isFavorite
        ? previous.favorites.filter((page) => page.href !== pathname)
        : [
            currentPage,
            ...previous.favorites.filter((page) => page.href !== pathname),
          ].slice(0, 50),
    }));
    setSavedPagesDirty(true);
  }

  function removeFavorite(href: string) {
    setSavedPages((previous) => ({
      ...previous,
      favorites: previous.favorites.filter((page) => page.href !== href),
    }));
    setSavedPagesDirty(true);
  }

  const canFavoriteCurrentPage =
    pathname !== "/" && pathname !== "/progresso" && pathname !== "/favoritos";
  const currentPageIsFavorite = savedPages.favorites.some(
    (page) => page.href === pathname,
  );

  return {
    savedPages,
    savedPagesError,
    toggleCurrentFavorite,
    removeFavorite,
    canFavoriteCurrentPage,
    currentPageIsFavorite,
  };
}
