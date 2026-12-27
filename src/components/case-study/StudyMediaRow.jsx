import { useEffect, useRef, useState } from "react";

export default function StudyMediaRow({ items, label, size = "default" }) {
  const track = useRef(null);
  const dialog = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    if (openIndex !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [openIndex]);

  function move(direction) {
    const first = track.current?.firstElementChild;
    if (first) track.current.scrollBy({ left: direction * (first.getBoundingClientRect().width + 12), behavior: "smooth" });
  }

  function step(direction) {
    setOpenIndex((index) => (index + direction + items.length) % items.length);
  }

  return (
    <div className="min-w-0">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-inter text-xs text-portfolio-text-muted">{label} · {items.length} images</span>
        <div className="flex gap-2">
          {[-1, 1].map((direction) => (
            <button key={direction} type="button" onClick={() => move(direction)}
              aria-label={direction < 0 ? "Previous images" : "Next images"}
              className="h-10 w-10 cursor-pointer border border-white/20 text-xl text-white hover:border-white/60 focus-visible:outline-2 focus-visible:outline-white">
              {direction < 0 ? "‹" : "›"}
            </button>
          ))}
        </div>
      </div>
      <div ref={track} className="study-media-track flex snap-x snap-mandatory items-start gap-3 overflow-x-auto">
        {items.map(({ src, caption }, index) => (
          <figure key={src} className={size === "large" ? "w-[92%] shrink-0 snap-start sm:w-[84%] lg:w-[88%]" : "w-fit max-w-[96%] shrink-0 snap-start sm:max-w-[88%]"}>
            <button type="button" onClick={() => setOpenIndex(index)} aria-label={`Enlarge ${caption}`}
              className={size === "large" ? "flex w-full cursor-zoom-in justify-center border border-white/10 bg-[#1b1b1b] p-[10px] focus-visible:outline-2 focus-visible:outline-white" : "inline-flex w-fit max-w-full cursor-zoom-in justify-center border border-white/10 bg-[#1b1b1b] p-[10px] focus-visible:outline-2 focus-visible:outline-white"}>
              <img src={src} alt={caption} loading="lazy" decoding="async" className={size === "large" ? "block h-auto max-h-[72dvh] w-full object-contain" : "block h-auto max-h-[65dvh] w-auto max-w-full object-contain"} />
            </button>
            <figcaption className="mt-2 font-inter text-sm leading-relaxed text-portfolio-text-muted">{caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} onClose={() => setOpenIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[94vw] max-w-[1400px] border border-white/20 bg-[#171717] p-3 text-white backdrop:bg-black/80 sm:p-5">
        {openIndex !== null && (
          <>
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="text-sm">{openIndex + 1} / {items.length}</span>
              <button type="button" onClick={() => dialog.current.close()} className="cursor-pointer border border-white/20 px-4 py-2">Close ×</button>
            </div>
            <img src={items[openIndex].src} alt={items[openIndex].caption} className="mx-auto max-h-[70dvh] w-full object-contain" />
            <div className="mt-3 flex items-center justify-between gap-3">
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="cursor-pointer px-3 py-2 text-xl">‹</button>
              <p className="text-center text-sm text-portfolio-text-secondary">{items[openIndex].caption}</p>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className="cursor-pointer px-3 py-2 text-xl">›</button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
