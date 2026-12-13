import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NOTES_ARE_DRAFTS, getNote, notes } from "@/content/notes";

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const n = getNote(params.slug);
  if (!n) return {};
  return {
    title: n.title,
    description: n.summary,
    alternates: { canonical: `/notes/${n.slug}` },
    robots: NOTES_ARE_DRAFTS ? { index: false } : undefined,
    openGraph: { type: "article", title: n.title, description: n.summary, url: `/notes/${n.slug}`, publishedTime: n.date, images: ["/og.png"] },
  };
}

export default function NotePage({ params }: { params: { slug: string } }) {
  const n = getNote(params.slug);
  if (!n) notFound();
  return (
    <article className="container">
      <div className="read-progress" aria-hidden="true" />
      <header className="article-head">
        <p className="crumb">
          <Link href="/notes">Notes</Link> / <time dateTime={n.date}>{n.dateLabel}</time> / {n.minutes} min read
        </p>
        <h1>{n.title}</h1>
        <p className="lede">{n.summary}</p>
        {NOTES_ARE_DRAFTS ? <p className="status note-status">Draft, under review</p> : null}
      </header>
      <div className="article-body">
        <div className="prose">{n.body}</div>
      </div>
      <nav className="pager" aria-label="Notes">
        <Link className="link" href="/notes">
          All notes
        </Link>
        <Link className="link" href="/#work">
          Selected work
        </Link>
      </nav>
    </article>
  );
}
