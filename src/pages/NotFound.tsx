import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Grain } from "@/components/Chrome";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    document.body.classList.add("loaded");
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Grain />
      <Navbar />
      <main className="page" style={{ minHeight: "80svh" }}>
        <p className="mono muted">0 chunks retrieved for “{location.pathname}”</p>
        <h1 className="big-404">
          4<em>0</em>4
        </h1>
        <p style={{ fontSize: 20, color: "#c9c8c2", maxWidth: "40ch" }}>This page isn't in the index. The rest of the site still is.</p>
        <Link to="/" className="btn-pill magnetic" style={{ marginTop: 24 }}>
          ← Back home
        </Link>
      </main>
      <Footer />
    </>
  );
};

export default NotFound;
