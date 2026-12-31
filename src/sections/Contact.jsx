import { useState } from "react";

import { BOOKING_URL, EMAIL, SOCIALS } from "../data/profile";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="panel contact">
      <h2 className="display huge">
        <span className="ink-in">Let’s</span>
        <span className="ink-in">talk.</span>
      </h2>
      <div className="contact-actions">
        <a className="pill solid" href={BOOKING_URL} target="_blank" rel="noreferrer">
          Book a call
        </a>
        <button type="button" className="pill" onClick={copy}>
          {copied ? "Email copied" : "Copy email"}
        </button>
        {SOCIALS.map((s) => (
          <a key={s.label} className="pill" href={s.href} target="_blank" rel="noreferrer">
            {s.label}
          </a>
        ))}
      </div>
      <p>By day I design and build. By night I read or watch something animated.</p>
    </section>
  );
}
