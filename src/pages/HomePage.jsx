import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import Work from "../sections/Work";
import About from "../sections/About";
import Contact from "../sections/Contact";

export default function HomePage() {
  // Sections blur in once the page has mounted.
  const [show, setShow] = useState(false);
  useEffect(() => setShow(true), []);

  return (
    <div className="relative min-h-screen">
      <div className="sticky top-0 z-50 site-navbar">
        <Navbar />
      </div>

      <main className="site-shell">
        <section id="heroSection" className="relative isolate pt-4">
          <Hero show={show} />
          <Work show={show} />
          <About show={show} />
          <Contact />
        </section>
      </main>
    </div>
  );
}
