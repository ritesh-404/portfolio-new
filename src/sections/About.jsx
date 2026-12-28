import MyWorld from "../components/MyWorld";
import { guavaTree, intro, rightNow } from "../data/about";
import guava from "../assets/vine/guava.webp";

export default function About() {
  return (
    <section id="aboutSection" className="about">
      <header className="section-head">
        <p className="script">field notes on a human</p>
        <h2>About me</h2>
      </header>

      <div className="about-intro">
        <p className="about-lead">{intro.lead}</p>
        <div className="chapters">
          {intro.chapters.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className="sign-off">{intro.signOff}</p>
      </div>

      <header className="section-head">
        <p className="script">the specimen, up close</p>
        <h2>The person behind the pixels</h2>
      </header>

      <div className="specimens">
        <article className="card tree-card">
          <small>Specimen 01 · Childhood</small>
          <h3>I raised a guava tree. We have not been properly introduced since.</h3>
          <img src={guava} alt="Engraving of a guava on its branch" loading="lazy" />
          {guavaTree.story.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <dl>
            {guavaTree.stats.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <article className="card lamp-card">
          <small>Specimen 02 · Nocturnal habits</small>
          <h3>One warm lamp, one book, several hours</h3>
          <p>
            At bedtime I often read in warm lamp light, sometimes for hours. The
            word “bedtime” is doing very little work here.
          </p>
        </article>

        <article className="card">
          <small>Specimen 03 · Screen behaviour</small>
          <h3>Still crazy about cartoons</h3>
          <p>
            I have loved Disney and Pixar style animated films since childhood,
            and I see no reason to stop. There is also a healthy amount of anime
            and short series.
          </p>
          <MyWorld />
        </article>

        <article className="card">
          <small>Current conditions</small>
          <h3>Right now</h3>
          <dl>
            {rightNow.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </section>
  );
}
