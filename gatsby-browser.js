// Design system load order — see DESIGN.md: tokens → legacy edge cases → shared primitives → page layouts → home reel
import "./src/styles/tokens.css";
import "./src/styles/legacy.css";
import "./src/styles/components.css";
import "./src/styles/site.css";
import "./src/styles/showreel.css";
import "photoswipe/style.css";
import "./src/styles/image-viewer.css";
import {
  enterRoute,
  leaveRoute,
  startRouteScroll,
} from "./src/utils/routeScroll";

if (process.env.NODE_ENV === "development") {
  void import("react-grab");
  void import("react-scan");
}

export const onClientEntry = () => {
  startRouteScroll();
};

export const onPreRouteUpdate = ({ prevLocation }) => {
  if (prevLocation) leaveRoute();
};

export const onRouteUpdate = ({ location, prevLocation }) => {
  if (typeof window === "undefined") {
    return;
  }

  enterRoute(location, prevLocation);

  window.dispatchEvent(
    new CustomEvent("view-counter-route-update", {
      detail: {
        pathname: location?.pathname || "/",
      },
    }),
  );
};

// routeScroll.js places every page, so Gatsby's own (smooth, interruptible) scroll stays off.
export const shouldUpdateScroll = () => false;
