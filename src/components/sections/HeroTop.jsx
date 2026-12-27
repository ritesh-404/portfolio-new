import favNew from "../../assets/images/fav-new.jpg";

const now = [
  ["Designing", "ChatGPT Highlights, a way to keep the good lines"],
  ["Listening", "Heat Waves, Photograph and friends. Press play"],
  ["Training", "Push, pull, legs. Six days a week"],
];

export default function HeroTop() {
  return (
    <header className="pb-8 pt-6">
      <div className="flex items-center gap-5">
        <img
          src={favNew}
          alt="Portrait of Ritesh"
          className="h-28 w-28 shrink-0 -rotate-3 border border-neutral-950 object-cover shadow-[6px_6px_0_#c8aaff] transition-transform duration-300 hover:rotate-3 sm:h-36 sm:w-36"
        />
        <div>
          <p className="font-script text-3xl leading-none text-[#7c4dff]">
            hey, I’m
          </p>
          <h1 className="text-4xl tracking-[-0.03em] text-neutral-950">
            Ritesh
          </h1>
          <p className="mt-1 text-sm text-neutral-500">Mumbai, India</p>
        </div>
      </div>

      <p className="mt-8 text-2xl leading-snug tracking-[-0.02em] text-neutral-950">
        I design interfaces and then{" "}
        <span className="bg-[linear-gradient(transparent_60%,#c8aaff_60%)]">
          build them
        </span>
        , mostly for startup founders.
      </p>

      <p className="mt-8 font-script text-3xl leading-none text-neutral-950">
        right now…
      </p>
      <dl className="mt-3 border border-neutral-950">
        {now.map(([label, text]) => (
          <div
            key={label}
            className="flex gap-4 border-b border-neutral-950 px-4 py-3 last:border-b-0 hover:bg-[#f1eaff]"
          >
            <dt className="w-24 shrink-0 text-sm text-[#7c4dff]">{label}</dt>
            <dd className="text-sm text-neutral-800">{text}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
