import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import full from "../assets/vine/plant.webp";
import base from "../assets/vine/leaves/base.webp";
import leaves from "../assets/vine/leaves/meta.json";

const images = import.meta.glob("../assets/vine/leaves/*.webp", {
  eager: true,
  import: "default",
});

// The artwork is laid out on a 1124 x 1879 canvas.
const WIDTH = 1124;
const HEIGHT = 1879;

// The light sweep plays on the first page load only, not when you navigate back.
let swept = false;

const percent = (value, total) => `${(value / total) * 100}%`;
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The hero plant: it grows, sways, its leaves move under the cursor,
// and a tap knocks one off before it grows back.
export default function HeroPlant() {
  const stage = useRef(null);
  const nodes = useRef([]);
  const near = useRef(new Set());
  const falling = useRef(new Set());
  const [showSweep] = useState(() => !swept);

  useEffect(() => {
    swept = true;
    const list = nodes.current;
    return () => gsap.killTweensOf(list.flatMap((n) => [n, n?.firstChild]));
  }, []);

  // Pointer position in artwork coordinates.
  const locate = (event) => {
    const box = stage.current.getBoundingClientRect();
    const scale = box.width / WIDTH;
    return {
      x: (event.clientX - box.left) / scale,
      y: (event.clientY - box.top) / scale,
      scale,
    };
  };

  useEffect(() => {
    const hero = stage.current.closest("section");

    const brush = (event) => {
      if (event.pointerType !== "mouse" || calm()) return;
      const m = locate(event);
      leaves.forEach((leaf, i) => {
        const cx = leaf.x + leaf.w / 2;
        const cy = leaf.y + leaf.h / 2;
        const close = Math.hypot(m.x - cx, m.y - cy) < Math.min(leaf.w, leaf.h) * 0.6;
        if (!close) return near.current.delete(i);
        if (near.current.has(i) || falling.current.has(i)) return;
        near.current.add(i);
        const side = leaf.px < cx ? -1 : 1;
        gsap
          .timeline()
          .to(nodes.current[i].firstChild, {
            rotation: 7 * side * (m.y < cy ? 1 : -1),
            duration: 0.25,
            overwrite: true,
          })
          .to(nodes.current[i].firstChild, {
            rotation: 0,
            duration: 1.6,
            ease: "elastic.out(1, 0.25)",
          });
      });
    };

    const drop = (event) => {
      if (calm() || event.target.closest("a, button")) return;
      const m = locate(event);
      // Later leaves are drawn on top, so search from the end.
      const i = leaves.findLastIndex((leaf) => {
        const dx = (m.x - leaf.x - leaf.w / 2) / (leaf.w / 2);
        const dy = (m.y - leaf.y - leaf.h / 2) / (leaf.h / 2);
        return dx * dx + dy * dy < 1;
      });
      if (i < 0 || falling.current.has(i)) return;
      falling.current.add(i);
      // The shade is cut to the whole plant, so hide it while a leaf is away.
      stage.current.classList.add("is-shedding");
      const node = nodes.current[i];
      gsap.to(node, { y: (HEIGHT - m.y) * m.scale, duration: 2.2, ease: "power1.in" });
      gsap.to(node, {
        x: 90 * m.scale,
        rotation: 60,
        duration: 0.55,
        yoyo: true,
        repeat: 3,
        ease: "sine.inOut",
        onComplete: () => {
          gsap.set(node, { x: 0, y: 0, rotation: 0, scale: 0 });
          gsap.to(node, {
            scale: 1,
            delay: 0.4,
            duration: 0.9,
            ease: "back.out(2)",
            onComplete: () => {
              falling.current.delete(i);
              if (!falling.current.size) stage.current?.classList.remove("is-shedding");
            },
          });
        },
      });
    };

    hero.addEventListener("pointermove", brush);
    hero.addEventListener("click", drop);
    return () => {
      hero.removeEventListener("pointermove", brush);
      hero.removeEventListener("click", drop);
    };
  }, []);

  const mask = { maskImage: `url(${full})`, WebkitMaskImage: `url(${full})` };

  return (
    <div className="hero-vine" aria-hidden="true">
      <div className="hero-grow">
        <div className="hero-sway" ref={stage}>
          <img className="hero-base" src={base} alt="" />
          {leaves.map((leaf, i) => {
            const origin = `${percent(leaf.px - leaf.x, leaf.w)} ${percent(leaf.py - leaf.y, leaf.h)}`;
            return (
              <div
                key={leaf.n}
                ref={(node) => (nodes.current[i] = node)}
                className="leaf"
                style={{
                  left: percent(leaf.x, WIDTH),
                  top: percent(leaf.y, HEIGHT),
                  width: percent(leaf.w, WIDTH),
                  height: percent(leaf.h, HEIGHT),
                  transformOrigin: origin,
                }}
              >
                <img
                  src={images[`../assets/vine/leaves/${leaf.n}.webp`]}
                  alt=""
                  style={{ transformOrigin: origin }}
                />
              </div>
            );
          })}
          <div className="hero-shade" style={mask}>
            <span /><span /><span /><span />
          </div>
          {showSweep && (
            <div className="hero-sweep" style={mask}>
              <span />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
