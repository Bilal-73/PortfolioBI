import { profile } from "@/data/profile";
import { SocialLinks } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="footer mono">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <span>AI · RAG · Agents · Vision</span>
      <SocialLinks className="socials socials-footer" size={16} />
      <a href="/#top" onClick={(e) => (window.location.pathname === "/" ? (e.preventDefault(), scrollTo({ top: 0, behavior: "smooth" })) : null)}>
        Back to top ↑
      </a>
    </footer>
  );
}
