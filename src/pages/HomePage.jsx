import { useCallback, useEffect, useRef, useState } from "react";

import Navbar from "../components/Navbar";
import { SECTIONS } from "../data/content";
import Home from "../sections/Home";
import Work from "../sections/Work";
import About from "../sections/About";
import Contact from "../sections/Contact";

// Wide screens walk sideways. Narrow or very short ones scroll down as usual.
const SIDEWAYS = "(min-width: 900px) and (min-height: 560px)";

export default function HomePage() {
  const track = useRef(null);
  const aim = useRef(0);
  const [current, setCurrent] = useState("home");

  const go = useCallback((id, behavior = "smooth") => {
    if (id === "resume") return window.open("/ritesh_resume.pdf", "_blank", "noopener");
    const index = SECTIONS.indexOf(id);
    if (index < 0) return;
    aim.current = index;
    const el = track.current;
    if (window.matchMedia(SIDEWAYS).matches) {
      el.scrollTo({ left: index * el.clientWidth, behavior });
    } else {
      document.getElementById(id).scrollIntoView({ behavior });
    }
  }, []);

  useEffect(() => {
    const el = track.current;
    const sideways = () => window.matchMedia(SIDEWAYS).matches;

    // Come back to the right panel after reading a case study.
    go(window.location.hash.slice(1), "instant");

    const onScroll = () => {
      const index = sideways()
        ? Math.round(el.scrollLeft / el.clientWidth)
        : Math.max(0, SECTIONS.findLastIndex((id) => document.getElementById(id).getBoundingClientRect().top < window.innerHeight / 2));
      setCurrent(SECTIONS[index]);
    };

    // One wheel gesture moves one panel.
    let quietUntil = 0;
    const onWheel = (event) => {
      if (!sideways() || event.ctrlKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      // Let a list inside a panel scroll first.
      const inner = event.target.closest("[data-scroll], .titles, .posters");
      if (inner && inner.scrollHeight > inner.clientHeight + 1) {
        const atEnd = event.deltaY > 0
          ? inner.scrollTop + inner.clientHeight >= inner.scrollHeight - 1
          : inner.scrollTop <= 0;
        if (!atEnd) return;
      }
      event.preventDefault();
      const now = performance.now();
      const busy = now < quietUntil;
      // Trackpads keep sending events while they coast, so wait for them to stop.
      quietUntil = Math.max(quietUntil, now + 180);
      if (busy || Math.abs(event.deltaY) < 8) return;
      quietUntil = now + 650;
      const next = Math.min(SECTIONS.length - 1, Math.max(0, aim.current + Math.sign(event.deltaY)));
      go(SECTIONS[next]);
    };

    const onKey = (event) => {
      const step = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[event.key];
      if (!step || !sideways() || event.altKey || event.metaKey) return;
      event.preventDefault();
      go(SECTIONS[Math.min(SECTIONS.length - 1, Math.max(0, aim.current + step))]);
    };

    const onSettle = () => {
      if (sideways()) aim.current = Math.round(el.scrollLeft / el.clientWidth);
    };
    const onResize = () => go(SECTIONS[aim.current], "instant");

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("scrollend", onSettle);
    el.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    onScroll();
    return () => {
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("scrollend", onSettle);
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [go]);

  useEffect(() => {
    window.history.replaceState(window.history.state, "", current === "home" ? window.location.pathname : `#${current}`);
  }, [current]);

  return (
    <div className="walk" data-at={current}>
      <Navbar current={current} go={go} />
      <main ref={track} className="track">
        <Home go={go} />
        <Work />
        <About />
        <Contact />
      </main>
    </div>
  );
}
