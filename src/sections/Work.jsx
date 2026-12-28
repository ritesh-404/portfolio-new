import { Link } from "wouter";

import projects from "../data/projects";
import stem from "../assets/vine/stem.webp";
import guava from "../assets/vine/guava.webp";
import pomegranate from "../assets/vine/pomegranate.webp";
import fig from "../assets/vine/fig.webp";
import plum from "../assets/vine/plum.webp";

const FRUITS = { guava, pomegranate, fig, plum };

export default function Work() {
  return (
    <section id="workSection" className="work">
      <header className="section-head">
        <p className="script">pick a fruit</p>
        <h2>Things I’ve made</h2>
      </header>

      <div className="vine-list" style={{ backgroundImage: `url(${stem})` }}>
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/work/${project.id}`}
            className="vine-row"
          >
            <img className="branch" src={FRUITS[project.fruit]} alt="" loading="lazy" />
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
