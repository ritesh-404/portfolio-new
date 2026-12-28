const BLUE = "#8299FF",
  GREEN = "#05DF72",
  PINK = "#FB64B6",
  PURPLE = "#C27AFF",
  ORANGE = "#FF8904",
  RED = "#FF6467";

const tint = (c) => ({
  background: `linear-gradient(225deg, ${c}26, transparent 65%)`,
  borderColor: `${c}55`,
});

function Cards({ items, cols = "sm:grid-cols-2" }) {
  return (
    <div className={`grid gap-4 ${cols}`}>
      {items.map(([color, title, text, big]) => (
        <div key={title} className="border p-6" style={tint(color)}>
          {big && (
            <p className="mb-2 text-4xl font-semibold" style={{ color }}>
              {big}
            </p>
          )}
          <p className="text-lg font-medium text-white">{title}</p>
          <p className="mt-2 text-sm leading-6 text-portfolio-text-secondary">
            {text}
          </p>
        </div>
      ))}
    </div>
  );
}

export const Stats = () => (
  <Cards
    cols="sm:grid-cols-3"
    items={[
      [
        GREEN,
        "click targets up top",
        "Fewer things competing on the first screen: the nav button and two hero buttons.",
        "6 → 3",
      ],
      [
        PINK,
        "feature blocks",
        "Four full-width sections became one bento block.",
        "4 → 1",
      ],
      [
        BLUE,
        "footer columns",
        "Legal moved under Industries to even out the heights.",
        "5 → 4",
      ],
    ]}
  />
);

export const Audit = () => (
  <Cards
    items={[
      [
        RED,
        "No focus on the first screen",
        "Two FREE pills, a sign-up button, a “Now live” badge and two big buttons. Six things asked for attention before anyone had read a sentence.",
      ],
      [
        ORANGE,
        "Walls of text",
        "Most sections were a headline and four or five lines. Even “how it works” was only text.",
      ],
      [
        PURPLE,
        "No room to breathe",
        "Dark and light bands with big type sat right on top of each other, so a simple product felt busy.",
      ],
      [
        PINK,
        "One idea, four sections",
        "Four full-width feature blocks made versions of the same point.",
      ],
      [
        BLUE,
        "Things in the wrong place",
        "The video sat a screen below the hero, a block of facts came before pricing and every FAQ answer was open.",
      ],
    ]}
  />
);

export const Measure = () => (
  <Cards
    cols="sm:grid-cols-3"
    items={[
      [
        GREEN,
        "Sign-up clicks",
        "Share of visitors who click “Start Answering Reviews”, old page against new.",
      ],
      [
        PINK,
        "Demo use",
        "How many visitors paste a review into the live demo, and how many then sign up.",
      ],
      [
        BLUE,
        "5-second test",
        "Show each hero briefly and ask what Typani does. Count the right answers.",
      ],
    ]}
  />
);
