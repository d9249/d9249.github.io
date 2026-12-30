import * as React from "react";

const regions = [
  { selector: ".article-table-wrap", name: "표" },
  { selector: "pre", name: "코드" },
];

/**
 * Tables and code blocks that are wider than the page scroll sideways. While one overflows it takes
 * keyboard focus (so the arrow keys can move it) and a name; when it fits it is plain text again.
 */
export default function useScrollableRegions(ref, html) {
  React.useEffect(() => {
    const boxes = new Map();
    regions.forEach(({ selector, name }) => {
      ref.current.querySelectorAll(selector).forEach((box, index) => {
        // a box the author already named keeps its role and name; only its focus follows the overflow
        const authored = box.hasAttribute("aria-label");
        boxes.set(
          box,
          authored ? null : `${name} ${index + 1}, 옆으로 넘겨 보기`,
        );
      });
    });
    const release = (box, label) => {
      box.removeAttribute("tabindex");
      if (!label) return;
      box.removeAttribute("role");
      box.removeAttribute("aria-label");
    };
    const update = () => {
      boxes.forEach((label, box) => {
        if (box.scrollWidth > box.clientWidth + 1) {
          box.tabIndex = 0;
          if (!label) return;
          box.setAttribute("role", "region");
          box.setAttribute("aria-label", label);
        } else release(box, label);
      });
    };
    const observer = new ResizeObserver(update);
    boxes.forEach((label, box) => {
      observer.observe(box);
      if (box.firstElementChild) observer.observe(box.firstElementChild);
    });
    document.fonts?.ready.then(update);
    return () => {
      observer.disconnect();
      boxes.forEach((label, box) => release(box, label));
    };
  }, [html, ref]);
}
