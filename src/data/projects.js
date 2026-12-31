import temporalImage from "../assets/projects/temporal/thumbnail.webp";
import typaniImage from "../assets/projects/typani/thumbnail.webp";
import openSeoImage from "../assets/projects/hero-sections/thumbnail.webp";
import chatgptHighlightsImage from "../assets/projects/chatgpt-highlights/thumbnail.webp";

// `summary` is the big line on the tile. `tile` picks its colours in walk.css.
const caseStudies = [
  {
    id: "chatgptHighlights",
    label: "ChatGPT Highlights",
    summary: "Keep the good parts of a reply",
    image: chatgptHighlightsImage,
    tile: "navy",
  },
  {
    id: "temporal",
    label: "Temporal AI",
    summary: "A landing page shaped by seven competitors",
    image: temporalImage,
    tile: "orange",
  },
  {
    id: "typani",
    label: "Typani AI",
    summary: "One page built around one action",
    image: typaniImage,
    tile: "lime",
  },
  {
    id: "heroSections",
    label: "Hero sections",
    summary: "Redesigns that point to a single click",
    image: openSeoImage,
    tile: "plum",
  },
];

export default caseStudies;
