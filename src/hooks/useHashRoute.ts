import { useEffect, useState } from "react";

/**
 * Minimal hash router: "#/case-study/<slug>" opens a case study page; any other hash
 * (like "#work") shows the home page and scrolls to that section.
 */
export function useHashRoute(): { caseStudy: string | null } {
  const read = () => {
    const m = window.location.hash.match(/^#\/case-study\/([\w-]+)/);
    return m ? m[1] : null;
  };
  const [caseStudy, setCaseStudy] = useState(read);

  useEffect(() => {
    const onHash = () => {
      const next = read();
      setCaseStudy(next);
      if (next) {
        window.scrollTo({ top: 0, behavior: "instant" });
      } else {
        // Wait for the home page to render, then jump to the requested section.
        const id = window.location.hash.slice(1);
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return { caseStudy };
}
