import { Link } from "react-router-dom";
import { profile } from "@/data/profile";
import { SocialLinks } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </span>
      <Link to="/blog">Blog</Link>
      <span>Press ⌘K to search</span>
      <SocialLinks className="socials socials-footer" size={16} />
    </footer>
  );
}
