import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { formatDate, posts } from "@/data/blog";
import { profile } from "@/data/profile";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function Blog() {
  useDocumentTitle(`Blog · ${profile.name}`);
  return (
    <>
      <Navbar active="blog" />
      <main className="page">
        <div className="eb">Blog</div>
        <h1 className="page-h1">
          Notes from <span>building AI.</span>
        </h1>
        <p className="lede">What I learn shipping RAG systems, agents and computer vision, written down.</p>
        {posts.length === 0 ? (
          <div className="blog-empty">
            <b>First post coming soon.</b>
            <p>
              Nothing published yet. In the meantime, the <Link to="/#work">projects</Link> and <Link to="/work/medical-rag">case studies</Link> show how I work.
            </p>
          </div>
        ) : (
          <ul className="posts">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`} className="post-row">
                  <div className="post-meta">
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                    <span>{p.minutes} min read</span>
                  </div>
                  <div>
                    <h2>{p.title}</h2>
                    {p.summary && <p>{p.summary}</p>}
                    {p.tags.length > 0 && (
                      <ul className="chips">
                        {p.tags.map((t) => (
                          <li key={t} className="chip">
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <span className="post-go" aria-hidden>
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}
