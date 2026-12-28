import { useRef, useState } from "react";

import { shelves } from "../data/about";

// The "dive into my world" pop-up: every book, film and show.
export default function MyWorld() {
  const dialog = useRef(null);
  const [active, setActive] = useState(shelves[0].id);
  const shelf = shelves.find((s) => s.id === active);

  return (
    <>
      <button
        type="button"
        className="dive"
        onClick={() => dialog.current.showModal()}
      >
        Dive into my world →
      </button>

      <dialog
        ref={dialog}
        className="world"
        aria-labelledby="world-title"
        // A click on the dark backdrop closes it.
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <div className="world-inside">
          <div className="world-top">
            <h3 id="world-title">The archive of questionable bedtimes</h3>
            <button type="button" onClick={() => dialog.current.close()}>
              Close
            </button>
          </div>

          <div className="world-tabs">
            {shelves.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === active}
                onClick={() => setActive(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <p className="script world-note">{shelf.note}</p>

          {shelf.recent && (
            <>
              <h4>Watched recently</h4>
              <ul>
                {shelf.recent.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h4>From before</h4>
            </>
          )}
          <ul>
            {shelf.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="world-foot">
            More will appear as my memory returns them.
          </p>
        </div>
      </dialog>
    </>
  );
}
