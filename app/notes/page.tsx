import type { Metadata } from "next";
import Link from "next/link";
import { notes } from "@/content/notes";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short technical notes on state verifiers, rubrics and evaluating agents.",
  alternates: { canonical: "/notes" },
};

export default function NotesIndex() {
  return (
    <div className="container">
      <header className="article-head">
        <p className="crumb">Notes</p>
        <h1>Notes from the work</h1>
        <p className="lede">
          Short write-ups on things I have had to get right: verifiers, rubrics, and telling a model failure from
          a broken task. No client detail.
        </p>
      </header>
      <ul className="notes-list" style={{ paddingBlock: "var(--space-5) var(--space-8)" }}>
        {notes.map((n) => (
          <li key={n.slug}>
            <p className="when">
              {n.dateLabel} / {n.minutes} min
            </p>
            <div>
              <Link href={`/notes/${n.slug}`}>{n.title}</Link>
              <p>{n.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
