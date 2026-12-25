import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/profile";
import { pad2 } from "@/lib/motion";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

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
  useDocumentTitle(`Paid projects · ${profile.name}`);

  return (
    <>
      <Navbar active="contact" />
      <main className="page">
        <Link to="/#contact" className="back">
          ← Back to contact
        </Link>
        <div className="eb">Freelance</div>
        <h1 className="page-h1">
          Have a project that needs an <span>AI engineer?</span>
        </h1>
        <p className="lede">
          I take on paid projects in AI, web and data. Tell me what you're trying to build and I'll tell you honestly whether I'm a good fit.
        </p>

        <h2 className="sub-h">What I do</h2>
        <div className="free-grid">
          {services.map((s, i) => (
            <div key={s.title}>
              <b>{pad2(i + 1)}</b>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>

        <h2 className="sub-h">How it works</h2>
        <dl className="terms">
          {terms.map((t) => (
            <div key={t.label}>
              <dt>{t.label}</dt>
              <dd>{t.value}</dd>
            </div>
          ))}
        </dl>

        <div className="ctas" style={{ marginTop: 48 }}>
          <a className="btn g" href={mailto}>
            Email me about a project
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
