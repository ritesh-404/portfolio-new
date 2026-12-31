import { lazy, Suspense } from "react";

import { hero } from "../data/content";
import portrait from "../assets/images/fav-new.jpg";

// Loaded after the text, so the page reads straight away.
const Signpost = lazy(() => import("../components/Signpost"));

export default function Home({ go }) {
  return (
    <section id="home" className="panel home">
      <div className="home-copy">
        <div className="who">
          <img src={portrait} alt="Portrait of Ritesh" />
          <span>{hero.name}</span>
        </div>
        <h1 className="display">
          {hero.lines.map((line) => (
            <span key={line} className="ink-in">{line}</span>
          ))}
        </h1>
        <p>{hero.intro}</p>
        <button type="button" className="pill solid" onClick={() => go("work")}>
          See my work
        </button>
      </div>
      <Suspense fallback={<div className="signpost" />}>
        <Signpost onPick={go} />
      </Suspense>
    </section>
  );
}
