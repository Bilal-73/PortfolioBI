import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { marked } from "marked";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { formatDate, getPost, posts } from "@/data/blog";
import { profile } from "@/data/profile";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug = "" } = useParams();
  const post = getPost(slug);
  useDocumentTitle(post ? `${post.title} · ${profile.name}` : `Blog · ${profile.name}`);
  // Posts are written by the site owner in the admin, so their Markdown (and any HTML in it) is trusted.
  const html = useMemo(() => (post ? (marked.parse(post.body, { async: false }) as string) : ""), [post]);
  if (!post) return <NotFound />;
  const i = posts.indexOf(post);
  const older = posts[i + 1];

  return (
    <>
      <Navbar active="blog" />
      <main className="page post">
        <Link to="/blog" className="back">
          ← All posts
        </Link>
        <div className="post-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.minutes} min read</span>
        </div>
        <h1 className="page-h1">{post.title}</h1>
        {post.summary && <p className="lede">{post.summary}</p>}
        {post.tags.length > 0 && (
          <ul className="chips post-tags">
            {post.tags.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        )}
        {post.cover && <img className="post-cover" src={post.cover} alt="" />}
        <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        {older && (
          <Link className="cs-next" to={`/blog/${older.slug}`}>
            <div>
              <small>Older post</small>
              <b>{older.title}</b>
            </div>
            <span aria-hidden>→</span>
          </Link>
        )}
      </main>
      <Footer />
    </>
  );
}
