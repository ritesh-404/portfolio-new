// Category options: "web", "mobile", or "experiments". The three original projects are web works.
import temporalImage from "../assets/projects/temporal/thumbnail.webp";
import typaniImage from "../assets/projects/typani/thumbnail.webp";
import openSeoImage from "../assets/projects/hero-sections/thumbnail.webp";
import chatgptHighlightsImage from "../assets/projects/chatgpt-highlights/thumbnail.webp";

const caseStudies = [
  {
    id: "chatgptHighlights",
    fruit: "guava",
    category: "web",
    label: "ChatGPT Highlights",
    image: chatgptHighlightsImage,
    cardDescription:
      "Feature concept for saving useful parts of ChatGPT replies, with highlights, notes and a saved library.",
  },
  {
    id: "temporal",
    fruit: "pomegranate",
    category: "web",
    label: "Temporal AI",
    image: temporalImage,
    cardDescription:
      "Concept landing page redesign for Temporal AI, shaped by a competitor analysis of seven rival products.",
  },
  {
    id: "typani",
    fruit: "fig",
    category: "web",
    label: "Typani AI",
    image: typaniImage,
    cardDescription:
      "Concept redesign of Typani's landing page, focused on one action and showing the product in use.",
  },
  {
    id: "heroSections",
    fruit: "plum",
    category: "web",
    label: "Hero sections",
    image: openSeoImage,
    cardDescription:
      "A set of hero section redesigns, each reworked to guide visitors toward a single clear action.",
  },
];

export default caseStudies;

// this is caseStudyCard.js 