import searchDataUrl from "../../../.json/search.json?url";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ui, type Locale } from "@/i18n/ui";
import SearchResult, { type ISearchItem } from "./SearchResult";

// The index is served as its own asset and fetched on first open, so pages do
// not ship the full article text inside the hydrated island.
let searchIndexPromise: Promise<ISearchItem[]> | null = null;

const loadSearchIndex = () => {
  if (!searchIndexPromise) {
    searchIndexPromise = fetch(searchDataUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`Search index: ${response.status}`);
        return response.json() as Promise<ISearchItem[]>;
      })
      .catch((error) => {
        searchIndexPromise = null;
        throw error;
      });
  }
  return searchIndexPromise;
};

interface SearchModalProps {
  locale?: Locale;
}

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// The island can be remounted on view transitions while document listeners
// live on. Keep one module-level bridge that points at the active instance.
let openActiveSearch: ((trigger?: HTMLElement | null) => void) | null = null;
let globalSearchShortcutBound = false;

const bindGlobalSearchShortcut = () => {
  if (globalSearchShortcutBound) return;
  globalSearchShortcutBound = true;

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const trigger = target?.closest<HTMLElement>("[data-search-trigger]");
    if (!trigger) return;
    event.preventDefault();
    openActiveSearch?.(trigger);
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openActiveSearch?.(null);
    }
  });
};

const SearchModal = ({ locale = "en" }: SearchModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchString, setSearchString] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [searchData, setSearchData] = useState<ISearchItem[] | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const t = ui[locale];

  const localizedData = useMemo(
    () =>
      (searchData ?? []).filter((item) =>
        locale === "de"
          ? item.slug.startsWith("de/")
          : !item.slug.startsWith("de/"),
      ),
    [locale, searchData],
  );

  const query = searchString.trim().toLowerCase();

  const { searchResult, totalTime } = useMemo(() => {
    if (!query) {
      return { searchResult: [] as ISearchItem[], totalTime: "0.000" };
    }

    const regex = new RegExp(escapeRegExp(query), "gi");
    const startTime = performance.now();
    const results = localizedData.filter((item) => {
      const title = item.frontmatter.title?.toLowerCase().match(regex);
      const description = item.frontmatter.description
        ?.toLowerCase()
        .match(regex);
      const categories = item.frontmatter.categories
        ?.join(" ")
        .toLowerCase()
        .match(regex);
      const tags = item.frontmatter.tags?.join(" ").toLowerCase().match(regex);
      const content = item.content.toLowerCase().match(regex);

      return Boolean(title || content || description || categories || tags);
    });
    const endTime = performance.now();

    return {
      searchResult: results,
      totalTime: ((endTime - startTime) / 1000).toFixed(3),
    };
  }, [query, localizedData]);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setSearchString("");
    setSelectedIndex(-1);
    const trigger = triggerRef.current;
    triggerRef.current = null;
    window.requestAnimationFrame(() => trigger?.focus());
  }, []);

  const openModal = useCallback((trigger?: HTMLElement | null) => {
    triggerRef.current =
      trigger ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);
    setIsOpen(true);
  }, []);

  useEffect(() => {
    bindGlobalSearchShortcut();
    openActiveSearch = openModal;
    return () => {
      if (openActiveSearch === openModal) openActiveSearch = null;
    };
  }, [openModal]);

  useEffect(() => {
    setSelectedIndex(-1);
  }, [query]);

  useEffect(() => {
    if (!isOpen || searchData) return;
    let active = true;
    loadSearchIndex()
      .then((items) => {
        if (active) setSearchData(items);
      })
      .catch((error) => console.error("Search index failed to load:", error));
    return () => {
      active = false;
    };
  }, [isOpen, searchData]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || selectedIndex < 0) return;
    dialogRef.current
      ?.querySelector(".search-result-item-active")
      ?.scrollIntoView({ block: "nearest" });
  }, [isOpen, selectedIndex]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeModal();
      return;
    }

    if (event.key === "Tab" && dialogRef.current) {
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (
        event.shiftKey &&
        (active === first || !dialogRef.current.contains(active))
      ) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }

    if (
      (event.key === "ArrowDown" || event.key === "ArrowUp") &&
      searchResult.length > 0
    ) {
      event.preventDefault();
      setSelectedIndex((current) =>
        event.key === "ArrowDown"
          ? current >= searchResult.length - 1
            ? 0
            : current + 1
          : current <= 0
            ? searchResult.length - 1
            : current - 1,
      );
      return;
    }

    if (
      event.key === "Enter" &&
      selectedIndex >= 0 &&
      selectedIndex < searchResult.length
    ) {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("a")) return;
      event.preventDefault();
      dialogRef.current
        ?.querySelector<HTMLAnchorElement>(".search-result-item-active a")
        ?.click();
    }
  };

  return (
    <div
      id="searchModal"
      className={`search-modal${isOpen ? " show" : ""}`}
      aria-hidden={!isOpen}
    >
      <div
        className="search-modal-overlay"
        onClick={closeModal}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        className="search-wrapper"
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-modal-title"
        onKeyDown={handleKeyDown}
      >
        <h2 id="search-modal-title" className="sr-only">
          {t.common.search}
        </h2>
        <div className="search-wrapper-header">
          <span className="search-wrapper-icon" aria-hidden="true">
            <svg viewBox="0 0 512 512" height="18" width="18">
              <path
                fill="currentColor"
                d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 100-288 144 144 0 100 288z"
              />
            </svg>
          </span>
          <input
            ref={inputRef}
            id="searchInput"
            placeholder={t.search.placeholder}
            className="search-wrapper-header-input"
            type="search"
            name="search"
            value={searchString}
            onChange={(event) => setSearchString(event.currentTarget.value)}
            autoComplete="off"
            spellCheck={false}
            aria-label={t.common.search}
            aria-controls="search-results"
          />
          {searchString && (
            <button
              type="button"
              className="search-wrapper-clear"
              aria-label={t.common.clearSearch}
              onClick={() => {
                setSearchString("");
                inputRef.current?.focus();
              }}
            >
              <svg viewBox="0 0 512 512" height="16" width="16" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M256 512A256 256 0 10256 0a256 256 0 100 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z"
                />
              </svg>
            </button>
          )}
          <button
            type="button"
            className="search-wrapper-close"
            aria-label={t.common.closeSearch}
            onClick={closeModal}
          >
            <svg viewBox="0 0 24 24" height="20" width="20" aria-hidden="true">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                d="M6 6l12 12M18 6L6 18"
              />
            </svg>
          </button>
        </div>
        <div id="search-results">
          <SearchResult
            searchResult={searchResult}
            searchString={query}
            locale={locale}
            selectedIndex={selectedIndex}
          />
        </div>
        <div className="search-wrapper-footer">
          <span className="flex items-center">
            <kbd aria-hidden="true">
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                <path d="M3.204 11h9.592L8 5.519 3.204 11zm-.753-.659 4.796-5.48a1 1 0 011.506 0l4.796 5.48c.566.647.106 1.659-.753 1.659H3.204a1 1 0 01-.753-1.659z" />
              </svg>
            </kbd>
            <kbd aria-hidden="true">
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                <path d="M3.204 5h9.592L8 10.481 3.204 5zm-.753.659 4.796 5.48a1 1 0 001.506 0l4.796-5.48c.566-.647.106-1.659-.753-1.659H3.204a1 1 0 00-.753 1.659z" />
              </svg>
            </kbd>
            {t.search.navigate}
          </span>
          <span className="flex items-center">
            <kbd aria-hidden="true">
              <svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
                <path
                  fillRule="evenodd"
                  d="M14.5 1.5a.5.5 0 01.5.5v4.8a2.5 2.5 0 01-2.5 2.5H2.707l3.347 3.346a.5.5 0 01-.708.708l-4.2-4.2a.5.5 0 010-.708l4-4a.5.5 0 11.708.708L2.707 8.3H12.5A1.5 1.5 0 0014 6.8V2a.5.5 0 01.5-.5z"
                />
              </svg>
            </kbd>
            {t.search.select}
          </span>
          {query && (
            <span role="status" aria-live="polite">
              <strong>{searchResult.length} </strong> {t.search.results} -{" "}
              {t.search.in} <strong>{totalTime} </strong> {t.search.seconds}
            </span>
          )}
          <span>
            <kbd aria-hidden="true">ESC</kbd> {t.search.close}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
