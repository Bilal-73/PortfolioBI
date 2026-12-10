import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Grain, ScrollProgress } from "@/components/Chrome";
import { useReveal } from "@/hooks/useReveal";
import { profile } from "@/data/profile";
import { pad2 } from "@/lib/motion";

const services = [
  {
    title: "AI & ML development",
    description: "RAG systems, agents, classifiers and computer-vision pipelines, delivered as a documented API you can run yourself.",
  },
  {
    title: "Web applications",
    description: "React front ends wired to your models or data, built to be maintained after I hand them over.",
  },
  {
    title: "Data analysis",
    description: "Cleaning, exploring and modelling your data, with a write-up of what it does and doesn't show.",
  },
  {
    title: "Consultation",
    description: "A call to scope an idea, pick a stack, or sanity-check whether ML is the right tool at all.",
  },
];

const terms = [
  { label: "First call", value: "Free" },
  { label: "Planning", value: "Fixed quote after scoping" },
  { label: "Development", value: "Priced per project" },
  { label: "Support", value: "Available after delivery" },
];

export default function PaidProjects() {
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Project enquiry")}`;
  useReveal();
  useEffect(() => {
    document.body.classList.add("loaded");
  }, []);

  return (
    <>
      <ScrollProgress />
      <Grain />
      <Navbar active="contact" />
      <main className="page">
        <Link to="/#contact" className="back">
          ← back to contact
        </Link>
        <div className="free-head">
          <span className="mono muted">Freelance</span>
          <h1 className="big-title" style={{ marginTop: 14 }}>
            Have a project that needs an <em>AI engineer?</em>
          </h1>
          <p style={{ marginTop: 20, fontSize: 19 }}>
            I take on paid projects in AI, web and data. Tell me what you're trying to build and I'll tell you honestly whether I'm a good
            fit.
          </p>
        </div>

        <h2 className="mono muted" style={{ margin: "64px 0 0", fontSize: 12 }}>
          What I do
        </h2>
        <div className="free-grid">
          {services.map((s, i) => (
            <div key={s.title} className="spot" data-reveal style={{ position: "relative", ["--d" as string]: `${i * 0.06}s` }}>
              <b className="mono">{pad2(i + 1)}</b>
              <h4>{s.title}</h4>
              <p>{s.description}</p>
            </div>
          ))}
        </div>

        <h2 className="mono muted" style={{ margin: "40px 0 14px", fontSize: 12 }}>
          How it works
        </h2>
        <dl className="terms mono" data-reveal>
          {terms.map((t) => (
            <div key={t.label}>
              <dt>{t.label}</dt>
              <dd>{t.value}</dd>
            </div>
          ))}
        </dl>

        <div className="contact-actions" data-reveal>
          <a className="btn-big magnetic" href={mailto} data-cursor="Write">
            <span className="btn-big-fill" />
            <span className="btn-big-text">Email me about a project</span>
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
