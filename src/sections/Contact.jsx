import { useEffect, useRef, useState } from "react";

import { BOOKING_URL, EMAIL, SOCIALS } from "../data/profile";
import stemEnd from "../assets/vine/stem-end.webp";
import bud from "../assets/vine/bud.webp";
import half from "../assets/vine/half.webp";
import bloom from "../assets/vine/bloom.webp";

export default function Contact() {
  const flower = useRef(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // The bud opens once it scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setOpen(true),
      { threshold: 0.6 },
    );
    observer.observe(flower.current);
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Unable to copy email:", error);
    }
  };

  return (
    <section id="footerSection" className="contact">
      <img className="contact-stem" src={stemEnd} alt="" loading="lazy" />
      <div ref={flower} className={`flower ${open ? "is-open" : ""}`} aria-hidden="true">
        <img src={bud} alt="" />
        <img src={half} alt="" />
        <img src={bloom} alt="" />
      </div>

      <p className="script">you reached the end of the vine</p>
      <h2>Let’s grow something</h2>
      <div className="contact-actions">
        <a href={BOOKING_URL} target="_blank" rel="noreferrer">
          Book a call →
        </a>
        <button type="button" onClick={copyEmail}>
          {copied ? "Email copied" : "Copy email"}
        </button>
      </div>
      <div className="socials">
        {SOCIALS.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}
