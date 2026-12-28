import { useState } from "react";

import Button from "../components/Button";
import { ArrowRightIcon, EnvelopeIcon } from "../components/icons";
import { BOOKING_URL, EMAIL, SOCIALS } from "../data/profile";

export default function Contact() {
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch (error) {
      console.error("Unable to copy email:", error);
    }
  };

  return (
    <section className="panel hero-reveal hero-reveal--rest border-x border-b border-neutral-950 bg-white">
      <div id="footerSection" className="about-footer pt-2">
        <div className="content-column">
          {/* ACTIONS */}
          <div className="about-footer-actions space-y-3">
            <div>
              <Button href={BOOKING_URL} external size="lg" className="w-full">
                Book a call
                <ArrowRightIcon />
              </Button>
            </div>
            <div>
              <Button
                variant="secondary"
                size="lg"
                className="w-full"
                onClick={copyEmail}
              >
                <EnvelopeIcon />
                {emailCopied ? "Email copied" : "Copy email"}
              </Button>
            </div>
          </div>

          {/* SOCIAL LINKS */}
          <div className="about-socials mt-5 flex items-center justify-center gap-[22px]">
            {SOCIALS.map(({ label, href, icon, iconClass = "" }) => (
              <a
                key={label}
                className="cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
              >
                <img className={`h-6 w-6 ${iconClass}`} src={icon} alt="" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
