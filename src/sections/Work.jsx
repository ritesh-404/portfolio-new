import { Link } from "wouter";

import projects from "../data/projects";

export default function Work() {
  return (
    <section id="work" className="panel work">
      <h2 className="sr-only">Work</h2>
      <div className="tiles">
        {projects.map((project) => (
          <Link key={project.id} href={`/work/${project.id}`} className={`tile ${project.tile}`}>
            <span className="tile-name">{project.label}</span>
            <strong className="display">{project.summary}</strong>
            <img src={project.image} alt="" loading="lazy" />
            <i aria-hidden="true">→</i>
          </Link>
        ))}
      </div>
    </section>
  );
}
