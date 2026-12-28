import { useEffect, useState } from "react";
import { useLocation } from "wouter";

const links = [
  { label: "Home", type: "home", href: "/" },
  { label: "Work", type: "scroll", href: "workSection" },
  { label: "About", type: "scroll", href: "aboutSection" },
  { label: "Resume", type: "file", href: "/ritesh_resume.pdf" },
  { label: "Contact me", type: "scroll", href: "footerSection" },
];

export default function Navbar() {
  const [location, navigate] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleHomeClick = (event) => {
    event.preventDefault();
    setMenuOpen(false);

    if (location === "/" || location === "/home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    navigate("/");
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "auto" });
    });
  };

  const handleScrollLink = (event, targetId) => {
    event.preventDefault();
    setMenuOpen(false);

    if (location === "/") {
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate(`/?scroll=${targetId}`);
    }
  };

  useEffect(() => {
    if (location !== "/") return;

    const target = new URLSearchParams(window.location.search).get("scroll");

    if (target) {
      window.requestAnimationFrame(() => {
        document
          .getElementById(target)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [location]);

  const renderLink = (link) => {
    const onClick =
      link.type === "home"
        ? handleHomeClick
        : link.type === "scroll"
          ? (event) => handleScrollLink(event, link.href)
          : () => setMenuOpen(false);

    return (
      <a
        key={link.label}
        href={link.type === "scroll" ? `#${link.href}` : link.href}
        onClick={onClick}
      >
        {link.label}
      </a>
    );
  };

  return (
    <header className={`nav ${scrolled || menuOpen ? "is-solid" : ""}`}>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "Close" : "Menu"}
      </button>
      <nav className={menuOpen ? "is-open" : ""}>{links.map(renderLink)}</nav>
    </header>
  );
}
