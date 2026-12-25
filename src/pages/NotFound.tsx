import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { openPalette } from "@/lib/palette";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Navbar />
      <main className="page" style={{ minHeight: "70svh" }}>
        <div className="eb">0 results for “{location.pathname}”</div>
        <h1 className="big-404">
          4<span>0</span>4
        </h1>
        <p className="lede">This page doesn't exist. The rest of the site still does.</p>
        <div className="ctas" style={{ marginTop: 32 }}>
          <Link to="/" className="btn g">
            ← Back home
          </Link>
          <button type="button" className="btn o" onClick={openPalette}>
            Search instead
          </button>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default NotFound;
