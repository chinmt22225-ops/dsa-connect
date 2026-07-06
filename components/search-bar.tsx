"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ChevronRight } from "lucide-react";
import { GLOBAL_SEARCH_DATA, type GlobalSearchItem } from "@/lib/data";

/* ══════════════════════════════════════════════
   UTILITIES
══════════════════════════════════════════════ */
function removeVietnameseTones(str: string): string {
  let result = str.toLowerCase();
  result = result.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  result = result.replace(/đ/g, "d");
  // Remove special characters and extra spaces
  result = result.replace(/[^a-z0-9 ]/g, " ");
  return result.replace(/\s+/g, " ").trim();
}

function useClickOutside(ref: React.RefObject<HTMLElement | null>, handler: () => void) {
  useEffect(() => {
    const listener = (e: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(e.target as Node)) {
        return;
      }
      handler();
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
}

/* ══════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════ */
export function SearchBar() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [isFocused, setIsFocused] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GlobalSearchItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  /* ── Filter Logic ── */
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setActiveIndex(-1);
      return;
    }

    const normalizedQuery = removeVietnameseTones(query);
    const keywords = normalizedQuery.split(" ").filter(Boolean);

    const filtered = GLOBAL_SEARCH_DATA.filter((item) => {
      const searchSpace = removeVietnameseTones(
        item.title + " " + item.description + " " + item.type + " " + item.enTerms.join(" ")
      );
      // All keywords must be present
      return keywords.every((kw) => searchSpace.includes(kw));
    }).slice(0, 8); // Limit to top 8 results

    setResults(filtered);
    setActiveIndex(filtered.length > 0 ? 0 : -1);
  }, [query]);

  /* ── Click Outside ── */
  useClickOutside(containerRef, () => {
    setIsFocused(false);
  });

  /* ── Keyboard Shortcuts & Navigation ── */
  useEffect(() => {
    function handleGlobalKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
        setIsFocused(true);
      }
    }
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      inputRef.current?.blur();
      setIsFocused(false);
      return;
    }

    if (!results.length || !isFocused) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && activeIndex < results.length) {
        handleSelect(results[activeIndex]);
      }
    }
  }

  function handleSelect(item: GlobalSearchItem) {
    setIsFocused(false);
    setQuery("");
    inputRef.current?.blur();
    router.push(item.url);
  }

  /* ── Render ── */
  const showDropdown = isFocused && query.trim().length > 0;

  return (
    <div className="search-bar-wrapper" ref={containerRef}>
      <div
        className={
          "search-bar-container " +
          (isFocused ? "search-bar-focused " : "") +
          (showDropdown ? "rounded-b-none border-b-transparent" : "")
        }
      >
        {/* Left icon */}
        <Search
          size={18}
          aria-hidden="true"
          className={
            "search-bar-icon " + (isFocused ? "search-bar-icon-focused" : "")
          }
        />

        {/* Input */}
        <input
          ref={inputRef}
          id="global-search"
          type="search"
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleInputKeyDown}
          placeholder="Tìm kiếm thuật toán, tài liệu, bài tập..."
          aria-label="Tìm kiếm tổng hợp"
          className="search-bar-input"
        />

        {/* Right action */}
        <div className="search-bar-right">
          {query ? (
            <button
              type="button"
              aria-label="Xoá tìm kiếm"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="search-clear-btn"
            >
              <X size={14} />
            </button>
          ) : (
            <kbd
              className={
                "search-kbd " + (isFocused ? "search-kbd-focused" : "")
              }
            >
              <span>Ctrl</span>
              <span className="search-kbd-sep">+</span>
              <span>K</span>
            </kbd>
          )}
        </div>
      </div>

      {/* ── Dropdown ── */}
      {showDropdown && (
        <div className="absolute left-0 right-0 top-full z-50 overflow-hidden rounded-b-xl border border-t-0 border-emeraldBrand/30 bg-slate-900/95 shadow-2xl backdrop-blur-md">
          {results.length > 0 ? (
            <ul className="max-h-[360px] overflow-y-auto py-2">
              {results.map((item, idx) => {
                const isActive = idx === activeIndex;
                let badgeColor = "bg-slate-800 text-slate-300 border-slate-700";
                if (item.type === "Kiến thức") badgeColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
                if (item.type === "Tài liệu") badgeColor = "bg-sky-500/10 text-sky-400 border-sky-500/20";
                if (item.type === "Bài tập") badgeColor = "bg-amber-500/10 text-amber-400 border-amber-500/20";

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={
                        "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors " +
                        (isActive ? "bg-white/10" : "hover:bg-white/5")
                      }
                    >
                      <div className="mt-0.5 shrink-0">
                        <span
                          className={"inline-block rounded border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider " + badgeColor}
                        >
                          {item.type}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4
                          className={
                            "truncate text-sm font-medium " +
                            (isActive ? "text-emerald-400" : "text-white")
                          }
                        >
                          {item.title}
                        </h4>
                        <p className="mt-1 truncate text-xs text-slate-400">
                          {item.description}
                        </p>
                      </div>
                      <ChevronRight
                        size={16}
                        className={
                          "shrink-0 self-center transition-opacity " +
                          (isActive ? "opacity-100 text-emerald-400" : "opacity-0 text-slate-500")
                        }
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-4 py-8 text-center">
              <Search size={24} className="mx-auto mb-3 text-slate-500 opacity-50" />
              <p className="text-sm text-slate-400">
                Không tìm thấy kết quả nào cho &quot;<span className="text-white">{query}</span>&quot;
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
