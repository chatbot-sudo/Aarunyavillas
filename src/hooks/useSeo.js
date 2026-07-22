import { useEffect } from "react";

const DEFAULT_TITLE =
  "Aarunya Villas - Luxury Living at Greenrich Highlands | Hyderabad";
const DEFAULT_DESCRIPTION =
  "Aarunya Villas - 322 luxury sun-drenched villas at Greenrich Highlands, Tukkuguda, Hyderabad. Experience premium living with world-class amenities.";

/**
 * Sets the per-page <title> and meta description for this JavaScript-rendered
 * SPA. Because the site is client-side rendered, each route needs to update
 * these tags on mount so crawlers (which execute JS) and the browser tab pick
 * up the page-specific SEO copy approved by the client.
 *
 * @param {{ title?: string, description?: string }} meta
 */
export default function useSeo({ title, description } = {}) {
  useEffect(() => {
    const previousTitle = document.title;

    if (title) document.title = title;

    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement("meta");
      descTag.setAttribute("name", "description");
      document.head.appendChild(descTag);
    }
    const previousDescription = descTag.getAttribute("content");
    if (description) descTag.setAttribute("content", description);

    return () => {
      document.title = previousTitle || DEFAULT_TITLE;
      descTag.setAttribute("content", previousDescription || DEFAULT_DESCRIPTION);
    };
  }, [title, description]);
}
