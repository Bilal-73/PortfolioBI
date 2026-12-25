import { Link } from "react-router-dom";
import { profile } from "@/data/profile";
import { openResume } from "@/lib/resume";
import { SocialLinks } from "./SocialIcons";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="gridbg" aria-hidden />
      <div className="contact-glow" aria-hidden />
      <div className="in">
        <div className="eb c">Contact</div>
        <h2>
          Let's build
          <br />
          something that <span>ships.</span>
        </h2>
        <p className="lede c">Open to AI engineering roles and freelance work.</p>
        <div className="ctas">
          <a className="btn g" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <button type="button" className="btn o" onClick={openResume} aria-haspopup="dialog">
            View résumé
          </button>
        </div>
        <SocialLinks />
        <Link className="free" to="/paid-projects">
          Have a paid project? See how freelance work goes ›
        </Link>
      </div>
    </section>
  );
}
