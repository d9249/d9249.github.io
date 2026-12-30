import * as React from "react";
import { Link } from "gatsby";
import useSiteSearch from "./useSiteSearch";
import { searchSite } from "../utils/siteSearch";

const MAX_RESULTS = 12;
const RECENT_ITEM_LIMIT = 8;

const BlogSearch = () => {
  const titleId = React.useId();
  const inputId = React.useId();
  const dialogRef = React.useRef(null);
  const inputRef = React.useRef(null);
  const triggerRef = React.useRef(null);
  const [open, setOpen] = React.useState(false);
  const { items: indexedItems, status, retry } = useSiteSearch(open);
  const [query, setQuery] = React.useState("");
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    setReady(true);
  }, []);

  const [visibleCount, setVisibleCount] = React.useState(MAX_RESULTS);
  const matches = React.useMemo(
    () => searchSite(indexedItems, query),
    [indexedItems, query],
  );
  const isSearching = query.trim().length > 0;
  const isReady = status === "ready";
  const results =
    isReady || isSearching
      ? matches.slice(0, isSearching ? visibleCount : RECENT_ITEM_LIMIT)
      : [];

  React.useEffect(() => {
    if (!open) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("search-is-open");
    const focusTimeout = window.setTimeout(() => inputRef.current?.focus(), 0);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimeout);
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("search-is-open");
      window.removeEventListener("keydown", handleKeyDown);
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        className="search-toggle"
        type="button"
        aria-label="검색 열기"
        aria-haspopup="dialog"
        aria-expanded={open}
        title={ready ? "검색" : "검색 준비 중"}
        disabled={!ready}
        onClick={() => setOpen(true)}
      >
        <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="6" />
          <path d="m16 16 4 4" />
        </svg>
      </button>
      {open ? (
        <div className="search-layer" role="presentation">
          <div
            className="search-backdrop"
            role="presentation"
            onClick={() => setOpen(false)}
          />
          <section
            ref={dialogRef}
            className="search-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <div className="search-dialog-head">
              <div>
                <h2 id={titleId}>사이트 검색</h2>
                <div className="search-input-shell">
                  <svg
                    className="search-input-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="6" />
                    <path d="m16 16 4 4" />
                  </svg>
                  <input
                    id={inputId}
                    ref={inputRef}
                    type="search"
                    value={query}
                    placeholder="글, 팁, 프로젝트, 페이지 검색"
                    aria-label="검색어"
                    autoComplete="off"
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setVisibleCount(MAX_RESULTS);
                    }}
                  />
                  {query ? (
                    <button
                      className="search-clear"
                      type="button"
                      aria-label="검색어 지우기"
                      title="Clear"
                      onClick={() => {
                        setQuery("");
                        setVisibleCount(MAX_RESULTS);
                        inputRef.current?.focus();
                      }}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7 7l10 10M17 7 7 17" />
                      </svg>
                    </button>
                  ) : null}
                </div>
              </div>
              <button
                className="search-close"
                type="button"
                aria-label="검색 닫기"
                title="Close"
                onClick={() => setOpen(false)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 7l10 10M17 7 7 17" />
                </svg>
              </button>
            </div>
            <div className="search-meta" role="status">
              {status === "loading"
                ? "글 목록을 불러오는 중"
                : status === "failed"
                  ? "글 목록을 불러오지 못했습니다."
                  : isSearching
                    ? `${matches.length}개 결과 · ${results.length}개 표시`
                    : "최근 글과 팁 · 프로젝트와 주요 페이지도 검색할 수 있습니다."}
            </div>
            {status === "loading" ? (
              <div className="search-empty search-wait">
                <span className="search-spinner" aria-hidden="true" />
                검색할 글을 받고 있습니다. 잠시만 기다려 주세요.
              </div>
            ) : null}
            {status === "failed" ? (
              <div className="search-empty search-wait">
                연결을 확인한 뒤 다시 시도해 주세요.
                <button
                  className="ui-button"
                  type="button"
                  onClick={() => {
                    inputRef.current?.focus();
                    retry();
                  }}
                >
                  다시 시도
                </button>
              </div>
            ) : null}
            {results.length ? (
              <div className="search-results">
                {results.map((post) => (
                  <Link
                    className="search-result"
                    key={post.id}
                    to={post.fields.slug}
                    onClick={() => setOpen(false)}
                  >
                    <span className="search-result-meta">
                      {[
                        post.sectionLabel,
                        post.categoryLabel,
                        post.frontmatter.date,
                      ]
                        .filter(Boolean)
                        .join(" / ")}
                    </span>
                    <strong>{post.frontmatter.title}</strong>
                    <span>{post.frontmatter.description}</span>
                    {post.frontmatter.tags?.length ? (
                      <span className="search-result-tags">
                        {post.frontmatter.tags.slice(0, 4).map((tag) => (
                          <small key={tag}>#{tag}</small>
                        ))}
                      </span>
                    ) : null}
                  </Link>
                ))}
                {isSearching && results.length < matches.length ? (
                  <button
                    className="ui-button search-more"
                    type="button"
                    onClick={() => {
                      const firstNewIndex = results.length;
                      setVisibleCount((count) => count + MAX_RESULTS);
                      window.requestAnimationFrame(() =>
                        dialogRef.current
                          ?.querySelectorAll(".search-result")
                          [firstNewIndex]?.focus(),
                      );
                    }}
                  >
                    결과 더 보기 ({matches.length - results.length}개 남음)
                  </button>
                ) : null}
              </div>
            ) : isReady ? (
              <div className="search-empty" role="status">
                검색 결과가 없습니다. 다른 검색어로 찾아보세요.
              </div>
            ) : null}
          </section>
        </div>
      ) : null}
    </>
  );
};

export default BlogSearch;
