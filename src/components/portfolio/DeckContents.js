import * as React from "react";
import { X } from "lucide-react";
import useModalDialog from "../useModalDialog";

export default function DeckContents({
  mobile,
  onClose,
  opener,
  sections,
  activeIndex,
  onSelect,
}) {
  const ref = React.useRef(null);
  useModalDialog(ref, mobile, opener);
  const list = React.useRef(null);
  const current = React.useRef(null);

  React.useEffect(() => {
    const row = current.current;
    if (!row) return;
    const pane = list.current;
    const group = row.parentElement;
    const reveal = () => {
      if (!pane.clientHeight) return;
      pane.scrollTop =
        group.offsetHeight <= pane.clientHeight
          ? group.offsetTop
          : row.offsetTop - (pane.clientHeight - row.offsetHeight) / 2;
    };
    reveal();
    if (pane.contains(document.activeElement))
      row.focus({ preventScroll: true });
    const observer = new ResizeObserver(reveal);
    observer.observe(pane);
    return () => observer.disconnect();
  }, [activeIndex, mobile]);

  function moveFocus(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const rows = [...list.current.querySelectorAll("button")];
    const index = rows.indexOf(event.target);
    const next = {
      ArrowUp: index - 1,
      ArrowDown: index + 1,
      Home: 0,
      End: rows.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    rows[next]?.focus();
  }

  const contents = (
    <nav
      className="deck-contents"
      id="portfolio-contents"
      aria-label="슬라이드 목차"
      ref={list}
      onKeyDown={moveFocus}
    >
      {sections.map(({ name, entries }) => (
        <section key={entries[0].slide.src}>
          <h2>{name}</h2>
          {entries.map(({ slide, index, label }) => {
            const selected = index === activeIndex;
            const folio = String(slide.index).padStart(2, "0");
            return (
              <button
                key={slide.src}
                type="button"
                ref={selected ? current : null}
                aria-label={folio + " " + label + " · " + name}
                title={slide.title}
                aria-current={selected ? "page" : undefined}
                tabIndex={mobile || selected ? 0 : -1}
                onClick={() => onSelect(index)}
              >
                <span>{folio}</span> {label}
              </button>
            );
          })}
        </section>
      ))}
    </nav>
  );
  if (!mobile) return contents;
  return (
    <dialog
      className="deck-sheet"
      ref={ref}
      aria-label="포트폴리오 목차"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="deck-sheet-heading">
        <strong>목차</strong>
        <button
          type="button"
          className="deck-action"
          aria-label="목차 닫기"
          onClick={onClose}
        >
          <X aria-hidden="true" />
        </button>
      </div>
      {contents}
    </dialog>
  );
}
