import { useLayoutEffect, useRef } from "react";
import { Link } from "wouter";

import projects from "../data/projects";
import stem from "../assets/vine/stem.webp";
import guava from "../assets/vine/guava.webp";
import pomegranate from "../assets/vine/pomegranate.webp";
import fig from "../assets/vine/fig.webp";
import plum from "../assets/vine/plum.webp";

const FRUITS = { guava, pomegranate, fig, plum };

// Where the centre of the stem sits (out of 600px) every 45px down stem.webp.
const STEM_X = [300, 301, 291, 286, 304, 318, 309, 294, 296, 307, 314, 327, 319, 304, 294, 302, 309, 304, 295, 289, 300];

// The cut end of each branch drawing, as a fraction of its height.
const CUT_Y = 0.56;

export default function Work() {
  const list = useRef(null);

  // Slide every branch sideways so its cut end meets the stem.
  useLayoutEffect(() => {
    const attach = () => {
      const phone = window.matchMedia("(max-width: 860px)").matches;
      const box = list.current.getBoundingClientRect();
      const tile = phone ? 150 : 190;
      const tileLeft = phone ? -60 : (box.width - tile) / 2;

      list.current.querySelectorAll(".branch").forEach((branch, i) => {
        const rect = branch.getBoundingClientRect();
        const row = branch.parentElement.getBoundingClientRect();
        const y = rect.top - box.top + rect.height * CUT_Y;
        const step = (((y / (tile * 1.5)) % 1) * 900) / 45;
        const n = Math.floor(step);
        const stemX = STEM_X[n] + (STEM_X[n + 1] - STEM_X[n]) * (step - n);
        const joint = box.left + tileLeft + (stemX / 600) * tile - row.left;
        const mirrored = !phone && i % 2 === 1;
        branch.style.setProperty("--x", `${joint - (mirrored ? rect.width : 0)}px`);
      });
    };

    const observer = new ResizeObserver(attach);
    observer.observe(list.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="workSection" className="work">
      <header className="section-head">
        <p className="script">pick a fruit</p>
        <h2>Things I’ve made</h2>
      </header>

      <div ref={list} className="vine-list" style={{ "--stem": `url(${stem})` }}>
        {projects.map((project) => (
          <Link key={project.id} href={`/work/${project.id}`} className="vine-row">
            {/* width/height keep the box the right size before the image loads */}
            <img className="branch" src={FRUITS[project.fruit]} alt="" width="800" height="820" />
            <article className="project-card">
              <img src={project.image} alt="" loading="lazy" />
              <h3>{project.label}</h3>
              <p>{project.cardDescription}</p>
              <span>Read the case study →</span>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
