import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Header from "./header";
import HeroSection from "./landing/hero-section";
import Services from "./landing/services";
import Contact from "./landing/contact";
import Footer from "./landing/footer";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Header />
    <main>
      <HeroSection />
      <Services />
      <Contact />
      <Footer />
    </main>
  </StrictMode>
);
