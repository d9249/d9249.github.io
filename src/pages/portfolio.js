import * as React from "react";
import PageHead from "../utils/PageHead";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  List,
  Maximize,
  Minimize,
  PanelLeftClose,
  RotateCw,
  ZoomIn,
} from "lucide-react";
import ImageViewer from "../components/ImageViewer";
import DeckContents from "../components/portfolio/DeckContents";
import usePortfolioDeck from "../components/portfolio/usePortfolioDeck";
import Layout from "../components/Layout";
import { Button } from "../components/ui";
import deck from "../data/portfolioSlides.json";

const slides = deck.slides.map((slide) => ({ ...slide, key: slide.src }));
const sections = [];
slides.forEach((slide, index) => {
  const [prefix] = slide.title.split(/ · | - | [①-⑨]| \/ /);
  const name = ["이상민", "경력과 제품", "제품 × 기술"].includes(prefix)
    ? "소개"
    : prefix;
  if (sections.at(-1)?.name !== name) sections.push({ name, entries: [] });
  const label =
    name === "소개"
      ? slide.title.split(" - ")[0]
      : slide.title
          .slice(name.length)
          .replace(/^( · | - | \/ | )/, "")
          .replace(/^Deep Dive [①-⑨] /, "");
  sections.at(-1).entries.push({ slide, index, label: label || name });
});

const number = (value) => String(value).padStart(3, "0");

function Action({ label, icon: Icon, showLabel, ...props }) {
  return (
    <button
      type="button"
      className="deck-action"
      title={label}
      aria-label={label}
      {...props}
    >
      <Icon aria-hidden="true" />
      {showLabel && <span>{label}</span>}
    </button>
  );
}

const PortfolioPage = () => {
  const {
    activeIndex,
    activeSlide,
    controlsVisible,
    isFallbackFullscreen,
    isLandscapeMode,
    isPresentationMode,
    stageRef,
    goFirst,
    goNext,
    goPrevious,
    goToSlide,
    toggleFullscreen,
    toggleLandscapeMode,
    leavePresentationMode,
  } = usePortfolioDeck(slides);
  const [mobile, setMobile] = React.useState(false);
  const [collapsed, setCollapsed] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [readerOpener, setReaderOpener] = React.useState(null);
  const contentsButton = React.useRef(null);
  const frame = React.useRef(null);
  const touch = React.useRef(null);
  const revealingControls = React.useRef(false);
  const contentsOpen = mobile ? sheetOpen : !collapsed;
  const last = slides.length - 1;

  React.useEffect(() => {
    const media = window.matchMedia("(max-width: 980px)");
    const update = () => {
      setMobile(media.matches);
      setSheetOpen(false);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (!activeSlide) {
    return (
      <Layout>
        <p className="shell">등록된 포트폴리오가 없습니다.</p>
      </Layout>
    );
  }

  const textId = activeSlide.text ? "portfolio-slide-text" : undefined;
  const openReader = async (event) => {
    const opener = event.currentTarget;
    if (isPresentationMode) await leavePresentationMode();
    setReaderOpener(opener);
  };

  const swipe = (event) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    const rotated =
      isLandscapeMode && window.matchMedia("(orientation: portrait)").matches;
    const [distance, cross] = rotated ? [dy, dx] : [dx, dy];
    if (Math.abs(distance) > 48 && Math.abs(distance) > Math.abs(cross)) {
      if (distance < 0) goNext();
      else goPrevious();
    }
  };

  return (
    <Layout>
      <section className="portfolio-shell" aria-label="이상민 포트폴리오">
        <header className="deck-heading">
          <button
            type="button"
            ref={contentsButton}
            className="deck-toggle"
            aria-expanded={contentsOpen}
            aria-controls={contentsOpen ? "portfolio-contents" : undefined}
            aria-haspopup={mobile ? "dialog" : undefined}
            onClick={() =>
              mobile ? setSheetOpen(true) : setCollapsed(!collapsed)
            }
          >
            {contentsOpen && !mobile ? (
              <PanelLeftClose aria-hidden="true" />
            ) : (
              <List aria-hidden="true" />
            )}
            목차
          </button>
          <h1 aria-live="polite">{activeSlide.title}</h1>
          <label className="deck-jump">
            주제 바로가기 <ChevronDown aria-hidden="true" />
            <select
              aria-label="주제 바로가기"
              value=""
              onChange={(event) => {
                goToSlide(Number(event.target.value));
                frame.current.focus({ preventScroll: true });
              }}
            >
              <option value="" disabled>
                주제 바로가기
              </option>
              {sections.map(({ name, entries }) => (
                <option key={name} value={entries[0].index}>
                  {name} · {entries[0].slide.index}장
                </option>
              ))}
            </select>
          </label>
        </header>
        <div className="presentation-shell">
          {contentsOpen && (
            <DeckContents
              mobile={mobile}
              sections={sections}
              activeIndex={activeIndex}
              opener={contentsButton.current}
              onClose={() => setSheetOpen(false)}
              onSelect={(index) => {
                goToSlide(index);
                setSheetOpen(false);
              }}
            />
          )}
          <div
            className={[
              "deck-stage",
              isPresentationMode && controlsVisible && "is-controls-visible",
              isFallbackFullscreen && "is-fallback-fullscreen",
              isLandscapeMode && "is-landscape-mode",
            ]
              .filter(Boolean)
              .join(" ")}
            ref={stageRef}
          >
            <button
              type="button"
              ref={frame}
              className="deck-frame"
              aria-label={activeSlide.alt + " 확대해서 읽기"}
              aria-describedby={textId}
              onPointerDown={() => {
                revealingControls.current =
                  isPresentationMode && !controlsVisible;
              }}
              onClick={(event) => {
                if (!event.detail || !revealingControls.current)
                  openReader(event);
              }}
              onTouchStart={(event) => {
                touch.current =
                  event.touches.length === 1 ? event.touches[0] : null;
              }}
              onTouchEnd={swipe}
              onTouchCancel={() => {
                touch.current = null;
              }}
            >
              <img
                className="deck-image"
                src={activeSlide.src}
                alt={activeSlide.alt}
                aria-describedby={textId}
                width={activeSlide.width}
                height={activeSlide.height}
                fetchpriority="high"
                draggable="false"
              />
              {textId && (
                <span id={textId} className="visually-hidden">
                  {activeSlide.text}
                </span>
              )}
            </button>
            <div
              className="deck-controls"
              role="group"
              aria-label="슬라이드 조작"
            >
              <Action
                className="deck-action deck-edge"
                label="첫 화면"
                icon={ChevronsLeft}
                onClick={goFirst}
                disabled={!activeIndex}
                aria-keyshortcuts="Home"
              />
              <Action
                label="이전"
                icon={ChevronLeft}
                onClick={goPrevious}
                disabled={!activeIndex}
                aria-keyshortcuts="ArrowLeft PageUp"
              />
              <span className="deck-counter" aria-live="polite">
                {number(activeIndex + 1)} / {number(slides.length)}
              </span>
              <Action
                label="다음"
                icon={ChevronRight}
                onClick={goNext}
                disabled={activeIndex === last}
                aria-keyshortcuts="ArrowRight PageDown"
              />
              <Action
                className="deck-action deck-edge"
                label="마지막 화면"
                icon={ChevronsRight}
                onClick={() => goToSlide(last)}
                disabled={activeIndex === last}
                aria-keyshortcuts="End"
              />
              <input
                type="range"
                className="deck-progress"
                aria-label="슬라이드 위치"
                style={{
                  "--progress": (activeIndex / Math.max(last, 1)) * 100 + "%",
                }}
                aria-valuetext={activeSlide.alt}
                min={1}
                max={slides.length}
                value={activeIndex + 1}
                onChange={(event) => goToSlide(event.target.valueAsNumber - 1)}
              />
              <Button
                variant="primary"
                className="deck-zoom"
                aria-label="확대해서 읽기"
                title="확대해서 읽기"
                onClick={openReader}
              >
                <ZoomIn aria-hidden="true" />
                <span>확대</span>
              </Button>
              <Action
                label={isLandscapeMode ? "세로보기" : "가로보기"}
                showLabel
                icon={RotateCw}
                onClick={toggleLandscapeMode}
                aria-pressed={isLandscapeMode}
                aria-keyshortcuts="R"
              />
              <Action
                label={isPresentationMode ? "나가기" : "전체화면"}
                showLabel
                icon={isPresentationMode ? Minimize : Maximize}
                onClick={toggleFullscreen}
                aria-keyshortcuts="F"
              />
            </div>
          </div>
        </div>
        {readerOpener && (
          <ImageViewer
            isDeck
            images={slides}
            index={activeIndex}
            returnFocus={readerOpener}
            onClose={(index) => {
              if (Number.isInteger(index)) goToSlide(index);
              setReaderOpener(null);
            }}
          />
        )}
      </section>
    </Layout>
  );
};

export default PortfolioPage;

export const Head = ({ location }) => (
  <PageHead
    location={location}
    title="이상민 포트폴리오"
    description="이상민의 AI 연구와 제품 개발 경험을 발표용 슬라이드로 정리한 포트폴리오 페이지입니다."
  />
);
