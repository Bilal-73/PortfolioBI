import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Ask } from "@/components/Ask";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SideRail } from "@/components/SocialIcons";
import { Grain, Loader, ScrollProgress } from "@/components/Chrome";
import { useReveal } from "@/hooks/useReveal";

const Index = () => {
  useReveal();

  // Links like "/#work" from other pages land before fonts settle the layout,
  // so the browser's own jump misses. Jump again once fonts are in.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    document.fonts.ready.then(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }));
  }, []);

  return (
    <>
      <Loader />
      <ScrollProgress />
      <Grain />
      <Navbar home />
      <SideRail />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Experience />
        <Ask />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Index;
