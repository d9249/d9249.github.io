import * as React from "react";
import { useLocation } from "@gatsbyjs/reach-router";
import {
  clampSlideIndex,
  slideIndexFromHash,
  fullscreenEvents,
  getFullscreenElement,
  requestNativeFullscreen,
  exitNativeFullscreen,
  lockLandscapeOrientation,
  unlockOrientation,
} from "./presentation";

export default function usePortfolioDeck(slides) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isNativeFullscreen, setIsNativeFullscreen] = React.useState(false);
  const [isFallbackFullscreen, setIsFallbackFullscreen] = React.useState(false);
  const [isLandscapeMode, setIsLandscapeMode] = React.useState(false);
  const [controlsVisible, setControlsVisible] = React.useState(true);
  const stageRef = React.useRef(null);
  const presentationOpener = React.useRef(null);
  const hideControlsTimerRef = React.useRef(null);
  const location = useLocation();
  const addressedIndex = React.useRef(0);
  const activeSlide = slides[activeIndex];
  const isPresentationMode = isNativeFullscreen || isFallbackFullscreen;

  // The address names the slide (/portfolio/#15) so it can be shared and survives a reload. The entry
  // is replaced, not added: Back leaves the deck instead of walking through its slides.
  React.useEffect(() => {
    if (activeIndex === addressedIndex.current) return undefined;
    // Safari refuses a burst of history writes (a held arrow key), so only the slide it rests on.
    const timer = window.setTimeout(() => {
      if (window.location.pathname !== location.pathname) return;
      addressedIndex.current = activeIndex;
      window.history.replaceState(
        window.history.state,
        "",
        `#${activeIndex + 1}`,
      );
    }, 150);
    return () => window.clearTimeout(timer);
  }, [activeIndex, location]);

  // Runs after the effect above, which must not write slide 1 over the address being read here.
  React.useEffect(() => {
    // the skip link's #main-content is not about slides
    if (location.hash && !/^#\d+$/.test(location.hash)) return;
    const index = slideIndexFromHash(location.hash, slides.length);
    addressedIndex.current = index ?? 0;
    setActiveIndex(index ?? 0);
    if (location.hash && index === null)
      window.history.replaceState(
        window.history.state,
        "",
        location.pathname + location.search,
      );
  }, [location, slides.length]);

  const goToSlide = React.useCallback(
    (nextIndex) => {
      setActiveIndex(clampSlideIndex(nextIndex, slides.length));
    },
    [slides.length],
  );

  const goFirst = React.useCallback(() => {
    goToSlide(0);
  }, [goToSlide]);

  const goNext = React.useCallback(() => {
    setActiveIndex((current) => clampSlideIndex(current + 1, slides.length));
  }, [slides.length]);

  const goPrevious = React.useCallback(() => {
    setActiveIndex((current) => clampSlideIndex(current - 1, slides.length));
  }, [slides.length]);

  const enterPresentationMode = React.useCallback(async (landscape = false) => {
    if (typeof document === "undefined" || !stageRef.current) {
      return;
    }

    presentationOpener.current = document.activeElement;
    document.activeElement?.blur?.();
    setControlsVisible(true);
    setIsLandscapeMode(landscape);

    try {
      await requestNativeFullscreen(stageRef.current);
      setIsFallbackFullscreen(false);
      setIsNativeFullscreen(true);

      if (landscape) {
        await lockLandscapeOrientation();
      }

      return;
    } catch {
      setIsFallbackFullscreen(true);
      setIsNativeFullscreen(false);
    }
  }, []);

  const leavePresentationMode = React.useCallback(async () => {
    unlockOrientation();
    setIsLandscapeMode(false);
    setIsFallbackFullscreen(false);

    if (getFullscreenElement()) {
      try {
        await exitNativeFullscreen();
      } catch {
        // Browser-level fullscreen exit can reject if the state changed first.
      }
    }

    setIsNativeFullscreen(false);
  }, []);

  const toggleFullscreen = React.useCallback(async () => {
    if (isPresentationMode) {
      await leavePresentationMode();
      return;
    }

    await enterPresentationMode(false);
  }, [enterPresentationMode, isPresentationMode, leavePresentationMode]);

  const toggleLandscapeMode = React.useCallback(async () => {
    if (isLandscapeMode) {
      unlockOrientation();
      setIsLandscapeMode(false);
      return;
    }

    if (!isPresentationMode) {
      await enterPresentationMode(true);
      return;
    }

    setIsLandscapeMode(true);
    await lockLandscapeOrientation();
  }, [enterPresentationMode, isLandscapeMode, isPresentationMode]);

  const showFullscreenControls = React.useCallback(() => {
    if (!isPresentationMode) {
      return;
    }

    window.clearTimeout(hideControlsTimerRef.current);
    setControlsVisible(true);
    hideControlsTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
    }, 1600);
  }, [isPresentationMode]);

  React.useEffect(() => {
    const handleFullscreenChange = () => {
      const isStageFullscreen = getFullscreenElement() === stageRef.current;
      setIsNativeFullscreen(isStageFullscreen);

      if (!isStageFullscreen) {
        unlockOrientation();
        setIsLandscapeMode(false);
      }
    };

    fullscreenEvents.forEach((eventName) => {
      document.addEventListener(eventName, handleFullscreenChange);
    });
    return () => {
      fullscreenEvents.forEach((eventName) => {
        document.removeEventListener(eventName, handleFullscreenChange);
      });
    };
  }, []);

  React.useEffect(() => {
    if (!isPresentationMode) {
      window.clearTimeout(hideControlsTimerRef.current);
      setControlsVisible(true);
      if (!document.querySelector("dialog[open]")) {
        presentationOpener.current?.focus({ preventScroll: true });
      }
      presentationOpener.current = null;
      return undefined;
    }

    showFullscreenControls();
    document.addEventListener("mousemove", showFullscreenControls);
    document.addEventListener("pointerdown", showFullscreenControls);

    return () => {
      window.clearTimeout(hideControlsTimerRef.current);
      document.removeEventListener("mousemove", showFullscreenControls);
      document.removeEventListener("pointerdown", showFullscreenControls);
    };
  }, [isPresentationMode, showFullscreenControls]);

  React.useEffect(() => {
    if (!isFallbackFullscreen) {
      return undefined;
    }

    const bodyOverflow = document.body.style.overflow;
    const rootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = rootOverflow;
    };
  }, [isFallbackFullscreen]);

  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.defaultPrevented ||
        document.querySelector(
          "dialog[open], .search-dialog, html.nav-is-open",
        ) ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }

      if (event.key === "Escape" && isPresentationMode) {
        event.preventDefault();
        leavePresentationMode();
        return;
      }
      if (isPresentationMode && event.key === "Tab") {
        const controls = stageRef.current.querySelectorAll(
          "button:enabled, input",
        );
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (
          !stageRef.current.contains(document.activeElement) ||
          document.activeElement === (event.shiftKey ? first : last)
        ) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus({ preventScroll: true });
        }
      }
      if (event.target.closest?.("select, input, textarea, [contenteditable]"))
        return;
      showFullscreenControls();

      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        goNext();
      }

      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goPrevious();
      }

      if (event.key === "Home") {
        event.preventDefault();
        goToSlide(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        goToSlide(slides.length - 1);
      }

      if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        toggleFullscreen();
      }

      if (event.key.toLowerCase() === "r") {
        event.preventDefault();
        toggleLandscapeMode();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    goNext,
    goPrevious,
    goToSlide,
    showFullscreenControls,
    isPresentationMode,
    leavePresentationMode,
    slides.length,
    toggleFullscreen,
    toggleLandscapeMode,
  ]);

  React.useEffect(() => {
    setActiveIndex((current) => clampSlideIndex(current, slides.length));
  }, [slides.length]);

  return {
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
  };
}
