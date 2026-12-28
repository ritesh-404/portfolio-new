import portrait from "../assets/images/fav-new.jpg";
import plant from "../assets/vine/plant.webp";

// Fixed positions (percent) so the fireflies don't jump between renders.
const FIREFLIES = [
  [8, 30], [22, 62], [31, 18], [14, 78], [27, 44], [5, 55],
  [35, 70], [19, 12], [30, 88], [11, 41], [38, 34], [24, 27],
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-vine" aria-hidden="true">
        <div className="hero-grow">
          <div className="hero-sway">
            <img src={plant} alt="" />
            <div
              className="hero-shade"
              style={{ maskImage: `url(${plant})`, WebkitMaskImage: `url(${plant})` }}
            >
              <span /><span /><span /><span />
            </div>
          </div>
        </div>
      </div>

      {FIREFLIES.map(([x, y], i) => (
        <span
          key={i}
          aria-hidden="true"
          className="firefly"
          style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-i * 0.9}s` }}
        />
      ))}

      <div className="hero-intro">
        <img className="hero-photo" src={portrait} alt="Portrait of Ritesh" />
        <p>
          Hey I’m
          <br />
          <strong>Ritesh Nishad</strong>
          <br />
          Living in Mumbai, India.
        </p>
        <h1>
          A software
          <br />
          product designer
        </h1>
        <p>
          I tend to bring a strong sense of taste and a lot of care into the
          products I design and build.
        </p>
        <a className="hero-more" href="#workSection">
          More →
        </a>
      </div>
    </section>
  );
}
