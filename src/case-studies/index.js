import { lazy } from "react";

/**
 * One line per case study: slug -> its own .jsx file.
 * Each page is code-split, so it only loads when visited.
 */
export const caseStudyPages = {
  chatgptHighlights: lazy(() => import("./ChatgptHighlights")),
  temporal: lazy(() => import("./Temporal")),
  typani: lazy(() => import("./Typani")),
  heroSections: lazy(() => import("./HeroSections")),
};