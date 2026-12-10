import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="footer mono">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <span>AI · RAG · Agents · Vision</span>
      <span>
        <a href={profile.instagram} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>{" "}
        ·{" "}
        <a href={profile.facebook} target="_blank" rel="noopener noreferrer">
          Facebook
        </a>
      </span>
      <a href="/#top" onClick={(e) => (window.location.pathname === "/" ? (e.preventDefault(), scrollTo({ top: 0, behavior: "smooth" })) : null)}>
        Back to top ↑
      </a>
    </footer>
  );
}
