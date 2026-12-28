import { createContext, useContext, useState } from "react";

import BlurIn from "../components/BlurIn";

// To reorder the reveal, change these numbers.
const REVEAL_ORDER = {
  toggle: 3,
  about: 4,
  workStyle: 5,
  journey: 6,
  goal: 7,
};

/* ------------------------------------------------------ */
/* STORY / TL;DR                                          */
/* ------------------------------------------------------ */
/* Story:  all text is black.                             */
/* TL;DR:  text is light grey, only <Em> phrases are black */

const ModeContext = createContext("tldr");

function Em({ children }) {
  const mode = useContext(ModeContext);
  return (
    <span
      className={`transition-colors duration-300 ${
        mode === "tldr" ? "text-neutral-950" : "text-inherit"
      }`}
    >
      {children}
    </span>
  );
}

function ViewToggle({ mode, onChange }) {
  const options = [
    ["tldr", "Short"],
    ["story", "Full story"],
  ];

  return (
    <div
      className="relative inline-grid grid-cols-2 border border-neutral-950"
      role="group"
      aria-label="About text length"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1/2 bg-neutral-950 transition-transform duration-300 ease-out ${
          mode === "story" ? "translate-x-full" : ""
        }`}
      />
      {options.map(([value, label]) => (
        <button
          key={value}
          type="button"
          aria-pressed={mode === value}
          onClick={() => onChange(value)}
          className={`relative cursor-pointer px-5 py-2.5 text-base leading-none transition-colors duration-300 ${
            mode === value
              ? "text-white"
              : "text-neutral-600 hover:text-neutral-950"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------ */
/* ABOUT INTRO                                            */
/* ------------------------------------------------------ */

export default function About({ show }) {
  const [mode, setMode] = useState("tldr");
  const bodyColor = mode === "story" ? "text-neutral-950" : "text-neutral-300";

  return (
    <div className="panel section-panel border-x border-b border-neutral-950 bg-white pt-8">
    <ModeContext.Provider value={mode}>
      <div id="aboutSection" className="pb-8">
        <BlurIn show={show} step={REVEAL_ORDER.toggle} className="mt-10">
          <ViewToggle mode={mode} onChange={setMode} />
        </BlurIn>

        <div
          className={`mt-8 space-y-4 text-lg leading-[1.6] tracking-[-0.01em] transition-colors duration-300 ${bodyColor}`}
        >
          <BlurIn show={show} step={REVEAL_ORDER.about}>
            <p className="text-pretty">
              Hey! I'm <Em>Ritesh</Em>, a{" "}
              <Em>software product designer from Mumbai, India.</Em> I enjoy
              figuring out how things work, why they look the way they do, and
              how they can be made better.{" "}
              <Em>
                I tend to bring a strong sense of taste and a lot of 🤌 care
                into the products I design and build.
              </Em>{" "}
            </p>
          </BlurIn>

          <BlurIn show={show} step={REVEAL_ORDER.workStyle}>
            <p className="text-pretty">
              I would enjoy working with ambitious founders and{" "}
              <Em>teams across product/web/brand design.</Em> I'm currently{" "}
              <Em>open to freelance projects</Em> and{" "}
              <Em>full-time opportunities.</Em>
            </p>
          </BlurIn>

          <BlurIn show={show} step={REVEAL_ORDER.journey}>
            <p className="text-pretty">
              My journey started with frontend development, not design ;){" "}
              <Em>
                I gradually got into design by paying more attention to the
                software I use every day and the little interactions that make
                an experience feel special.
              </Em>{" "}
              Something as simple as the hover interactions in the Microsoft
              Store can catch my attention. They're just so delightful.
            </p>
          </BlurIn>

          <BlurIn show={show} step={REVEAL_ORDER.goal}>
            <p className="text-pretty">
              I'm still learning, building, and exploring different sides of
              design.{" "}
              <Em>
                My goal is to grow into a design engineer who can think through
                a problem, design a thoughtful solution, and bring it to life.
              </Em>
            </p>
          </BlurIn>
        </div>
      </div>
    </ModeContext.Provider>
    </div>
  );
}
