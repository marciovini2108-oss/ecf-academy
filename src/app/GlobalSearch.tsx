import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import { ExternalLink } from "./ExternalLink";
import {
  allEntries,
  pageEntries,
  type SearchEntry,
} from "./globalSearchData";
import {
  categoryOptions,
  filterByCategory,
  normalize,
  searchEntries,
  selectDiverseSuggestions,
} from "./globalSearchRanking";
import { Icon } from "./icons";

const optionPrefix = "global-search-option-";

function useCompactSearchPlaceholder() {
  const [isCompact, setIsCompact] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(max-width: 900px)").matches,
  );

  useEffect(() => {
    const update = () => setIsCompact(window.innerWidth <= 900);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return isCompact;
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );
}

function useSearchShortcut(
  inputRef: RefObject<HTMLInputElement>,
  onActivate: () => void,
) {
  useEffect(() => {
    function handleShortcut(event: globalThis.KeyboardEvent) {
      const isPaletteKey =
        (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      const isSlash =
        event.key === "/" &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !isTypingTarget(event.target);
      if (!isPaletteKey && !isSlash) return;
      event.preventDefault();
      inputRef.current?.focus();
      inputRef.current?.select();
      onActivate();
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [inputRef, onActivate]);
}

function useDismissOnOutside(
  containerRef: RefObject<HTMLElement>,
  isOpen: boolean,
  onDismiss: () => void,
) {
  useEffect(() => {
    if (!isOpen) return;
    function handleOutside(event: Event) {
      if (!containerRef.current?.contains(event.target as Node)) onDismiss();
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("focusin", handleOutside);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("focusin", handleOutside);
    };
  }, [containerRef, isOpen, onDismiss]);
}

function SearchEntryContent({ entry }: { entry: SearchEntry }) {
  return (
    <>
      <span className="global-search-category">{entry.category}</span>
      <strong>{entry.title}</strong>
      <span>{entry.description}</span>
    </>
  );
}

function SuggestedEntries({ onSelect }: { onSelect: () => void }) {
  const suggestedEntries = [
    pageEntries.find((entry) => entry.href === "/ecf/blocos"),
    pageEntries.find((entry) => entry.href === "/ecd/blocos"),
    pageEntries.find((entry) => entry.href === "/simuladores"),
    pageEntries.find((entry) => entry.href === "/incentivos"),
    pageEntries.find((entry) => entry.href === "/glossario"),
  ].filter((entry): entry is SearchEntry => entry !== undefined);

  return (
    <>
      <p className="global-search-count">Acessos rápidos</p>
      <ul>
        {suggestedEntries.map((entry) => (
          <li key={`${entry.category}-${entry.href}-${entry.title}`}>
            <Link to={entry.href} onClick={onSelect}>
              <SearchEntryContent entry={entry} />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function GlobalSearchResults({
  matchingEntries,
  categoryFilter,
  setCategoryFilter,
  onSelect,
}: {
  matchingEntries: SearchEntry[];
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
  onSelect: () => void;
}) {
  const categorizedEntries = filterByCategory(matchingEntries, categoryFilter);
  const visibleEntries = selectDiverseSuggestions(categorizedEntries, 12);

  return (
    <>
      <p className="global-search-count">
        {categorizedEntries.length}{" "}
        {categorizedEntries.length === 1 ? "resultado" : "resultados"}
        {categorizedEntries.length > visibleEntries.length
          ? ` · exibindo ${visibleEntries.length}`
          : ""}
      </p>
      <div className="global-search-filters" aria-label="Filtrar resultados">
        {categoryOptions.map((category) => (
          <button
            type="button"
            key={category}
            aria-pressed={categoryFilter === category}
            onClick={() => setCategoryFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <ul>
        {visibleEntries.map((entry) => (
          <li key={`${entry.category}-${entry.href}-${entry.title}`}>
            {entry.external ? (
              <ExternalLink href={entry.href}>
                <SearchEntryContent entry={entry} />
              </ExternalLink>
            ) : (
              <Link to={entry.href} onClick={onSelect}>
                <SearchEntryContent entry={entry} />
              </Link>
            )}
            {entry.sourceHref && (
              <ExternalLink
                className="global-search-source-link"
                href={entry.sourceHref}
              >
                {entry.sourceLabel ?? "Abrir fonte oficial"}
              </ExternalLink>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("Todas");
  const [activeIndex, setActiveIndex] = useState(-1);
  const navigate = useNavigate();
  const isCompact = useCompactSearchPlaceholder();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const normalizedQuery = normalize(query.trim());

  const matchingEntries = useMemo(
    () => searchEntries(allEntries, normalizedQuery),
    [normalizedQuery],
  );
  const showResults = suggestionsOpen || query.trim().length > 0;
  const panelOpen = suggestionsOpen;

  // Atalhos globais: "/" e Ctrl/⌘ K focam a busca de qualquer página.
  useSearchShortcut(inputRef, () => setSuggestionsOpen(true));
  useDismissOnOutside(containerRef, suggestionsOpen, () =>
    setSuggestionsOpen(false),
  );

  function optionLinks() {
    return Array.from(
      containerRef.current?.querySelectorAll<HTMLAnchorElement>(
        ".global-search-results li > a:first-child",
      ) ?? [],
    );
  }

  // Sincroniza a opção ativa (aria-activedescendant) com o DOM dos resultados.
  useEffect(() => {
    const links = optionLinks();
    links.forEach((link, index) => {
      link.id = `${optionPrefix}${index}`;
      link.dataset.active = String(index === activeIndex);
    });
    if (activeIndex >= 0) links[activeIndex]?.scrollIntoView?.({ block: "nearest" });
  });

  useEffect(() => {
    setActiveIndex(-1);
  }, [normalizedQuery, categoryFilter, suggestionsOpen]);

  function openFirstResult(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const activeLink = activeIndex >= 0 ? optionLinks()[activeIndex] : undefined;
    if (activeLink) {
      activeLink.click();
      setSuggestionsOpen(false);
      return;
    }
    const first = matchingEntries[0] as SearchEntry | undefined;
    if (!first) return;
    setSuggestionsOpen(false);
    if (first.external) {
      window.location.assign(first.href);
      return;
    }
    void navigate(first.href);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      if (suggestionsOpen) {
        setSuggestionsOpen(false);
      } else {
        setQuery("");
      }
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      const links = optionLinks();
      if (!links.length) return;
      event.preventDefault();
      setSuggestionsOpen(true);
      setActiveIndex((current) => {
        const step = event.key === "ArrowDown" ? 1 : -1;
        return (current + step + links.length) % links.length;
      });
    }
  }

  return (
    <div className="global-search" ref={containerRef}>
      <form role="search" aria-label="Busca global" onSubmit={openFirstResult}>
        <Icon name="search" size={18} className="global-search-icon" />
        <label className="visually-hidden" htmlFor="global-content-search">
          Buscar em ECF, ECD e conteúdos relacionados
        </label>
        <input
          ref={inputRef}
          id="global-content-search"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSuggestionsOpen(true);
          }}
          onFocus={() => setSuggestionsOpen(true)}
          onClick={() => setSuggestionsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={
            isCompact ? "Buscar" : "Buscar registro, erro ou conceito"
          }
          autoComplete="off"
          aria-controls={panelOpen && showResults ? "global-search-results" : undefined}
          aria-autocomplete="list"
          aria-activedescendant={
            activeIndex >= 0 ? `${optionPrefix}${activeIndex}` : undefined
          }
        />
        <kbd className="global-search-shortcut" aria-hidden="true">
          Ctrl K
        </kbd>
        <button type="submit">Buscar</button>
      </form>
      {panelOpen && showResults && (
        <div
          id="global-search-results"
          className="global-search-results"
          role="region"
          aria-label="Sugestões e resultados de busca"
        >
          <p className="visually-hidden" role="status" aria-live="polite">
            {query.trim().length === 0
              ? "Atalhos disponíveis"
              : normalizedQuery.length < 2
                ? "Digite ao menos dois caracteres"
                : `${matchingEntries.length} resultados`}
          </p>
          {query.trim().length === 0 ? (
            <SuggestedEntries onSelect={() => setSuggestionsOpen(false)} />
          ) : normalizedQuery.length < 2 ? (
            <p>Digite ao menos dois caracteres para pesquisar.</p>
          ) : matchingEntries.length === 0 ? (
            <p>
              Nenhum resultado encontrado. Tente o código, nome do registro ou
              outro termo.
            </p>
          ) : (
            <GlobalSearchResults
              matchingEntries={matchingEntries}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              onSelect={() => {
                setQuery("");
                setSuggestionsOpen(false);
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
