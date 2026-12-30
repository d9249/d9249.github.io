import * as React from "react";
import { withPrefix } from "gatsby";
import { navItems } from "../data/navigation";
import { createSearchIndex } from "../utils/siteSearch";

const pages = createSearchIndex([], navItems);
let request = null;

const loadIndex = () => {
  request ??= fetch(withPrefix("/search-index.json"))
    .then((response) => {
      if (!response.ok) throw new Error(`Search index: ${response.status}`);
      return response.json();
    })
    .then((entries) => entries.concat(pages))
    .catch((error) => {
      request = null;
      throw error;
    });
  return request;
};

/** The article index (gatsby-node.js writes it), fetched the first time the dialog opens. */
export default function useSiteSearch(open) {
  const [items, setItems] = React.useState(null);
  const [failed, setFailed] = React.useState(false);
  const [attempt, setAttempt] = React.useState(0);

  React.useEffect(() => {
    if (!open || items) return undefined;
    let current = true;
    setFailed(false);
    loadIndex().then(
      (loaded) => current && setItems(loaded),
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, [attempt, items, open]);

  return {
    items: items || pages,
    status: items ? "ready" : failed ? "failed" : "loading",
    retry: () => {
      setFailed(false);
      setAttempt((count) => count + 1);
    },
  };
}
