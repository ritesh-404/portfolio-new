import MyWorld from "../components/MyWorld";
import Radio from "../components/Radio";
import { guavaTree, letter, notes, shelves, spines } from "../data/about";
import guava from "../assets/vine/guava.webp";

const books = shelves.find((s) => s.id === "books").items;
const films = shelves.find((s) => s.id === "animated").recent;

export default function About() {
  return (
    <section id="aboutSection" className="about">
      <header className="section-head">
        <p className="script">a bit about the person</p>
        <h2>About me</h2>
      </header>

      <div className="journal">
        <article className="card letter">
          <div>
            <h3 className="script">{letter.greeting}</h3>
            {letter.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="script signature">Ritesh</p>
          </div>
          <dl>
            {notes.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <article className="card tree-card">
          <img src={guava} alt="Engraving of a guava on its branch" loading="lazy" />
          <div>
            <h3>I grew a guava tree I’ve never tasted</h3>
            {guavaTree.story.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <ol className="timeline">
            {guavaTree.timeline.map(([when, what]) => (
              <li key={when}>
                <strong>{when}</strong>
                <span>{what}</span>
              </li>
            ))}
          </ol>
        </article>

        <article className="card shelf-card">
          <h3>I read before I sleep</h3>
          <p>One warm lamp and one book, sometimes for hours.</p>
          <ul className="shelf">
            {books.map((title, i) => (
              <li key={title} style={{ background: spines[i][0], height: spines[i][1] }}>
                <span>{title}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="card ticket-card">
          <h3>The movies I never outgrew</h3>
          <p>
            I’ve loved animated films since I was a kid. These are the ones I
            watched most recently.
          </p>
          <ul className="tickets">
            {films.map((title) => (
              <li key={title}>{title}</li>
            ))}
          </ul>
          <MyWorld />
        </article>

        <Radio />
      </div>
    </section>
  );
}
