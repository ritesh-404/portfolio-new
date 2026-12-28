import { useEffect, useRef, useState } from "react";

import HeroSection from "../components/sections/HeroSection";
import Navbar from "../components/ui/Navbar";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <div className="sticky top-0 z-50 site-navbar">
        <Navbar />
      </div>

      <HeroSection />
    </div>
  );
}
