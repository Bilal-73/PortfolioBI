import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SearchSection } from "@/components/Search";
import { Marquee } from "@/components/Marquee";
import { Projects } from "@/components/Projects";
import { HowIBuild } from "@/components/HowIBuild";
import { Compare } from "@/components/Compare";
import { Experience } from "@/components/Experience";
import { Specs } from "@/components/Specs";
import { Education } from "@/components/Education";
import { GitHubActivity } from "@/components/GitHubActivity";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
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
      <Navbar home />
      <main>
        <Hero />
        <SearchSection />
        <Marquee />
        <Projects />
        <HowIBuild />
        <Experience />
        <Compare />
        <Specs />
        <Education />
        <GitHubActivity />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Index;
