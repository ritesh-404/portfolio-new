import { useState } from "react";

import { about, watched } from "../data/content";

// Drop poster images into src/assets/posters and they replace the title list.
const posters = Object.entries(
  import.meta.glob("../assets/posters/*.{webp,jpg,jpeg,png}", { eager: true, import: "default" }),
).map(([path, src]) => ({ src, title: path.split("/").pop().replace(/\.\w+$/, "") }));

const tints = ["#ff8c19", "#3dd3ee", "#b4dc19", "#c9aff0", "#ffafa5"];

export default function About() {
  const [tab, setTab] = useState("Films");

  return (
    <section id="about" className="panel about">
      <div className="about-me">
        <h2 className="display">{about.statement}</h2>
        {about.text.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>

      <div className="box books" data-scroll>
        <h3 className="display">I read at night</h3>
        <ol>
          {about.books.map((book) => (
            <li key={book}>{book}</li>
          ))}
        </ol>
      </div>

      <div className="box watched">
        <h3 className="display">I watch a lot</h3>
        {posters.length ? (
          <ul className="posters">
            {posters.map((p) => (
              <li key={p.src}>
                <img src={p.src} alt={p.title} title={p.title} loading="lazy" />
              </li>
            ))}
          </ul>
        ) : (
          <>
            <div className="tabs">
              {Object.keys(watched).map((name) => (
                <button key={name} type="button" className="pill" aria-pressed={tab === name} onClick={() => setTab(name)}>
                  {name}
                </button>
              ))}
            </div>
            <ul className="titles">
              {watched[tab].map((title, i) => (
                <li key={title} style={{ "--tint": tints[i % tints.length] }}>{title}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
