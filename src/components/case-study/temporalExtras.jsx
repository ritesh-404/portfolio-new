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
            <p className="mb-2 text-5xl font-semibold" style={{ color }}>
              {big}
            </p>
          )}
          <p className="text-lg font-medium text-white">{title}</p>
          {text && (
            <p className="mt-2 text-sm leading-6 text-portfolio-text-secondary">
              {text}
            </p>
          )}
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
        BLUE,
        "competitor pages studied",
        "From Cadence to Airflow, checked in August 2026.",
        "7",
      ],
      [
        PINK,
        "before and after comparisons",
        "Navbar, hero, workflow demo, 7 illustrations and 6 page sections.",
        "16",
      ],
      [
        GREEN,
        "concept illustrations",
        "Each one built around a single idea.",
        "7",
      ],
    ]}
  />
);

export const Problems = () => (
  <Cards
    items={[
      [
        RED,
        "“What does it do?”",
        "The hero said who uses Temporal, not what it is. Now the headline says it and a flow shows code surviving failure.",
      ],
      [
        ORANGE,
        "Pictures that didn’t explain",
        "Generic metaphors became graphics tied to Workflows, Activities and Event History.",
      ],
      [
        PURPLE,
        "A menu you had to read",
        "Links are now paired with icons, so you can scan instead of reading every label.",
      ],
      [
        BLUE,
        "Everything weighed the same",
        "Bento grids and uniform cards give more space to what matters more.",
      ],
    ]}
  />
);

export const Noticed = () => (
  <Cards
    items={[
      [
        BLUE,
        "Code is everywhere",
        "Five of the seven show code. Developers want to see it, not just hear about it.",
        "5/7",
      ],
      [
        PINK,
        "Temporal is the target",
        "Restate, Inngest and Trigger.dev each have a “vs Temporal” page.",
        "3/7",
      ],
      [
        PURPLE,
        "Dark is common",
        "Inngest, Trigger.dev, Prefect and Airflow use dark pages.",
        "4/7",
      ],
      [
        ORANGE,
        "Explanation is rare",
        "Few pages use illustrations to explain how things work. That was my opening.",
      ],
    ]}
  />
);

export const Steps = () => (
  <Cards
    cols="sm:grid-cols-3"
    items={[
      [
        BLUE,
        "1. Understand",
        "Read the docs and watched tutorials to learn what backend engineers care about.",
      ],
      [
        PINK,
        "2. Compare",
        "Studied what other developer tools did well and where they lost me.",
      ],
      [
        GREEN,
        "3. Show it",
        "Drew how the product actually behaves, instead of hiding it behind metaphors.",
      ],
    ]}
  />
);

/* same order as conceptIllustrations */
export const changes = [
  "This illustration felt static and lifeless, so I added motion and improved the visuals.",
  "The original was a static box with some text. I researched how Temporal handles failures, then drew a detailed illustration of that process.",
  "Same problem: static boxes and text. Activities are functions that can be retried on their own, so I proposed an animated concept showing a retry happening without stopping the whole run.",
  "This had the same issues, so I researched how state machines work and redesigned it.",
  "I made visual improvements only.",
  "A happy computer is a metaphor, not a workflow, so it did little to build trust. I dug through Temporal’s website and drew a realistic workflow showing how Temporal helps when things fail.",
  "The original “Watch demo” was a text button that was easy to scroll past. I took a clean frame from the demo video, added a clear play button and made it much larger, so the demo is easier to notice.",
];
