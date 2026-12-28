import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import Work from "../sections/Work";
import About from "../sections/About";
import Contact from "../sections/Contact";

export default function HomePage() {
  return (
    <div className="garden">
      <Navbar />
      <main>
        <Hero />
        <Work />
        <About />
        <Contact />
      </main>
    </div>
  );
}
