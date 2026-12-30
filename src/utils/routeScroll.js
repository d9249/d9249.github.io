/*
 * Where the page stands after a route change (gatsby-browser.js wires this up).
 *
 *   new page            → the very top, at once
 *   new page with #id   → that element, at once
 *   back / forward      → where the reader left that history entry, at once
 *   link on this page   → the CSS smooth scroll (html { scroll-behavior })
 *
 * A page can still change height after it appears (the home reel sizes its cases, fonts and images
 * arrive), so the position is held until the layout is quiet or the reader moves.
 */
const QUIET_MS = 800;
const LIMIT_MS = 10000;
const OWN_SCROLL_MS = 300;

let entryKey = null;
let lastTop = 0;
let returning = false;
let nativeJump = false;
let release = () => {};

const storageKey = (key) => `scroll:${key}`;

const readTop = (key) => {
  try {
    const value = window.sessionStorage.getItem(storageKey(key));
    return value === null ? null : Number(value);
  } catch {
    return null;
  }
};

const saveTop = (top) => {
  if (!entryKey) return;
  try {
    window.sessionStorage.setItem(storageKey(entryKey), String(top));
  } catch {
    // Private windows can refuse storage; the page then opens at the top.
  }
};

// Entries made by the browser (a typed address, a plain #link) have no key of their own.
const stampEntry = () => {
  const { state } = window.history;
  if (state?.key) return state.key;
  const key = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  window.history.replaceState({ ...state, key }, "");
  return key;
};

const hashTarget = (hash) => {
  if (!hash) return null;
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
};

const toTop = (top) => () =>
  window.scrollTo({ behavior: "instant", left: 0, top });
// A reel shot fills the screen, so it starts at the very top; anything else clears the masthead.
const toElement = (element) => () => {
  if (element.matches("[data-shot]"))
    toTop(element.getBoundingClientRect().top + window.scrollY)();
  else element.scrollIntoView({ behavior: "instant" });
};

const hold = (place) => {
  release();
  const root = document.documentElement;
  const started = performance.now();
  let height = 0;
  let top = 0;
  let quietTimer;
  const apply = () => {
    place();
    height = root.scrollHeight;
    top = window.scrollY;
    window.clearTimeout(quietTimer);
    quietTimer = window.setTimeout(finishWhenLoaded, QUIET_MS);
  };
  const onScroll = () => {
    if (Math.abs(window.scrollY - top) < 2) return;
    // Right after the change the browser may still be moving the page itself.
    if (
      root.scrollHeight !== height ||
      performance.now() - started < OWN_SCROLL_MS
    )
      apply();
    else release();
  };
  const observer = new ResizeObserver(apply);
  const limitTimer = window.setTimeout(() => release(), LIMIT_MS);
  const inputs = ["wheel", "touchstart", "pointerdown", "keydown"];
  const stop = () => {
    window.clearTimeout(quietTimer);
    window.clearTimeout(limitTimer);
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
    inputs.forEach((name) => window.removeEventListener(name, stop, true));
    if (release === stop) release = () => {};
  };
  function finishWhenLoaded() {
    if (
      document.readyState === "complete" &&
      document.fonts?.status !== "loading"
    )
      stop();
    else quietTimer = window.setTimeout(finishWhenLoaded, QUIET_MS);
  }
  release = stop;
  inputs.forEach((name) =>
    window.addEventListener(name, stop, { capture: true, passive: true }),
  );
  window.addEventListener("scroll", onScroll, { passive: true });
  observer.observe(document.body);
  apply();
};

export const startRouteScroll = () => {
  stampEntry();
  // Before the router's own listener, so it already sees the key.
  window.addEventListener("popstate", () => {
    nativeJump = !window.history.state?.key;
    returning = !nativeJump;
    stampEntry();
  });
  window.addEventListener(
    "scroll",
    () => {
      // On back/forward the browser can move the old page before the new one is drawn.
      if (!returning && !nativeJump) lastTop = window.scrollY;
    },
    { passive: true },
  );
  window.addEventListener("pagehide", () => saveTop(window.scrollY));
};

export const leaveRoute = () => {
  release();
  saveTop(returning || nativeJump ? lastTop : window.scrollY);
};

export const enterRoute = (location, prevLocation) => {
  const target = hashTarget(location.hash);
  const wasReturning = returning;
  const wasNativeJump = nativeJump;
  returning = false;
  nativeJump = false;
  entryKey = window.history.state?.key || null;
  lastTop = window.scrollY;

  if (!prevLocation) {
    const { type } = performance.getEntriesByType("navigation")[0] || {};
    const saved =
      type === "reload" || type === "back_forward" ? readTop(entryKey) : null;
    if (saved !== null) hold(toTop(saved));
    else if (target) hold(toElement(target));
    return;
  }

  if (wasReturning) {
    const saved = readTop(entryKey);
    if (saved === null && target) hold(toElement(target));
    else hold(toTop(saved || 0));
    return;
  }

  if (location.pathname === prevLocation.pathname) {
    // The browser has already started a plain #link's scroll.
    if (wasNativeJump) return;
    if (target) target.scrollIntoView();
    else if (!location.hash) window.scrollTo(0, 0);
    return;
  }

  hold(target ? toElement(target) : toTop(0));
};
