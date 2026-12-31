import { SECTIONS } from "../data/content";

const RESUME = "/ritesh_resume.pdf";

export default function Navbar({ current, go }) {
  return (
    <header className="nav">
      <nav>
        {SECTIONS.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={current === id ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              go(id);
            }}
          >
            {id}
            <Scribble />
          </a>
        ))}
        <a href={RESUME} target="_blank" rel="noreferrer">
          resume
          <Scribble />
        </a>
      </nav>
    </header>
  );
}

// The hand-drawn circle.
function Scribble() {
  return (
    <svg viewBox="0 0 140 52" preserveAspectRatio="none" aria-hidden="true">
      <path
        pathLength="1"
        d="M22 9C52 1 112 2 130 16C146 31 112 47 70 48C32 50 3 40 5 27C7 13 40 5 80 6C108 7 134 14 136 27C137 40 104 46 66 45C36 44 12 38 10 28"
      />
    </svg>
  );
}
