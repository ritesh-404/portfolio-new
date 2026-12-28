import BlurIn from "../components/BlurIn";
import { Link } from "wouter";
import caseStudyData from "../data/projects";

function WorkLink({ study, className, children, ariaLabel }) {
  if (study.href) {
    return (
      <a
        href={study.href}
        className={className}
        aria-label={ariaLabel}
        target="_blank"
        rel="noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={`/work/${study.id}`}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}

function WorkItem({ study }) {
  return (
    <article className="selected-work-item">
      <h2 className="mb-6 text-base font-geist-sans leading-[1.45] sm:text-lg md:text-xl">
        <WorkLink
          study={study}
          className="cursor-pointer text-neutral-500 transition-colors duration-200 hover:text-neutral-950"
        >
          {study.label}
        </WorkLink>
        <p className="w-full text-base leading-[1.45] text-pretty text-neutral-950 sm:text-lg">
          {study.cardDescription}
        </p>
      </h2>

      <WorkLink
        study={study}
        className="group block w-full cursor-pointer overflow-hidden border border-neutral-300 bg-white p-2.5 transition-colors duration-200 hover:border-neutral-500"
        ariaLabel={`Open ${study.label}`}
      >
        <img
          className="block h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
          src={study.image}
          alt={`${study.label} preview`}
          loading="lazy"
        />
      </WorkLink>
    </article>
  );
}

function SelectedWorks() {
  return (
    <section className="w-full" aria-label="Selected work">
      <div className="selected-works flex w-full flex-col gap-[60px]">
        {caseStudyData.map((study) => (
          <WorkItem key={study.id} study={study} />
        ))}
      </div>
    </section>
  );
}

export default function Work({ show }) {
  return (
    <BlurIn id="workSection" show={show} step={2}>
      <div className="panel section-panel border-x border-b border-neutral-950 bg-white">
        <h2 className="pb-6 pt-2 text-2xl text-neutral-950">
          Things I’ve made
        </h2>
        <SelectedWorks />
      </div>
    </BlurIn>
  );
}
