import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/content/work";
import { ArrowRight } from "@/components/icons";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCaseStudy(params.slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.outcome,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: { type: "article", title: c.title, description: c.outcome, url: `/work/${c.slug}`, images: ["/og.png"] },
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const c = getCaseStudy(params.slug);
  if (!c) notFound();
  const i = caseStudies.indexOf(c);
  const prev = caseStudies[i - 1];
  const next = caseStudies[i + 1];

  return (
    <article className="container">
      <div className="read-progress" aria-hidden="true" />
      <header className="article-head">
        <p className="crumb">
          <Link href="/#work">Work</Link> / {c.stage}
        </p>
        <h1>{c.title}</h1>
        <p className="lede">{c.outcome}</p>
        {c.status ? <p className="status note-status">{c.status}</p> : null}
        {c.team ? <p className="mono muted note-status">{c.team}</p> : null}
        <dl className="facts">
          <div>
            <dt>Lifecycle stage</dt>
            <dd>{c.stage}</dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>{c.role}</dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>{c.period}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{c.stack.join(" / ")}</dd>
          </div>
        </dl>
      </header>

      <div className="article-body">
        {c.sections.map((s) => (
          <section key={s.heading} data-reveal>
            <h2>{s.heading}</h2>
            <div className="prose">{s.body}</div>
          </section>
        ))}
      </div>

      <nav className="pager" aria-label="More case studies">
        {prev ? (
          <Link className="link" href={`/work/${prev.slug}`}>
            Previous: {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="link" href={`/work/${next.slug}`}>
            Next: {next.title} <ArrowRight />
          </Link>
        ) : (
          <Link className="link" href="/#work">
            All work
          </Link>
        )}
      </nav>
    </article>
  );
}
