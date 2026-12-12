import Link from "next/link";
import { SectionHead } from "@/components/blocks";
import { caseStudies } from "@/content/work";
import { notes } from "@/content/notes";
import { credentials, experience, sideBuilds, site } from "@/content/profile";

const lifecycle = [
  {
    stage: "Data",
    title: "Datasets and guidelines",
    text: "Fine-tuning samples from real repositories, chart-to-code pairs, annotation guidelines and the review gates around them.",
    href: "/work/fine-tuning-data-code-assistant",
    link: "Code-assistant data",
    core: true,
  },
  {
    stage: "Training",
    title: "Trajectories and feedback",
    text: "ReAct tool-use trajectories, corrected model turns, and ranked comparisons that feed reward models.",
    href: "/work/agent-trajectories-tool-use",
    link: "Agent trajectories",
    core: true,
  },
  {
    stage: "Evaluation",
    title: "Rubrics and benchmarks",
    text: "Binary rubrics, failure taxonomies, difficulty measured by repeated runs, coding and web-agent evaluations.",
    href: "/work/rubrics-and-agent-evals",
    link: "Rubrics and evals",
    core: true,
  },
  {
    stage: "RL",
    title: "Environments and verifiers",
    text: "Tasks on simulated platforms, SQL state verifiers, JSON test harnesses, tool-call sequence checks.",
    href: "/work/rl-environment-state-verifiers",
    link: "State verifiers",
    core: true,
  },
  {
    stage: "Deployment",
    title: "Products and delivery",
    text: "Six years of full-stack engineering: React, Next.js, Node.js, PostgreSQL, Docker. Client applications in production.",
    href: "/work/erp-solar-company",
    link: "ERP case study",
    core: false,
  },
];

const delivery = [
  {
    label: "Scope",
    body: "Start from what the research team will do with the output. Write acceptance criteria that can be checked, and freeze the environment, prompts and data sources before anyone starts producing.",
  },
  {
    label: "Onboard",
    body: "New contributors work from written guidelines with worked examples, and everything they submit is reviewed. Review loosens only when a full batch passes clean.",
  },
  {
    label: "Gate",
    body: "Each task passes five checks: the author’s own, an automated review, a reviewer, a calibrator, and delivery sign-off. The calibrator’s decision overrides the automated one.",
  },
  {
    label: "Measure",
    body: "First-pass yield, rework rate and review turnaround, tracked by defect type. A cluster of the same defect is a guideline problem, so I fix the guideline.",
  },
  {
    label: "Escalate",
    body: "When a requirement is ambiguous, work on it stops until the question is answered. A guess multiplied across a team is expensive to undo.",
  },
];

export default function Home() {
  return (
    <div className="container">
      <section className="hero" aria-labelledby="hero-name">
        <h1 id="hero-name">{site.name}</h1>
        <p className="positioning">
          I build the data, evaluations and environments that frontier models are trained and measured on.
        </p>
        <p className="specifics">
          AI engineer and team lead at Turing since 2024. I design <strong>fine-tuning datasets</strong>,{" "}
          <strong>rubrics and benchmarks</strong>, and <strong>RL environments with state verifiers</strong> for
          models and AI agents built by frontier AI labs, and I lead the contributor teams that deliver them.
          Before that, six years shipping full-stack products. PMP certified.
        </p>
        <div className="actions">
          <a className="button" href="#work">
            View work
          </a>
          <Link className="button button--quiet" href="/resume">
            Resume
          </Link>
        </div>
        <dl className="hero-facts">
          <div>
            <dt>Now</dt>
            <dd>AI Engineer Team Lead, Turing (remote)</dd>
          </div>
          <div>
            <dt>Based</dt>
            <dd>Accra, Ghana. Open to remote roles.</dd>
          </div>
          <div>
            <dt>Background</dt>
            <dd>8 years in software: front end, full stack, then AI.</dd>
          </div>
          <div>
            <dt>Credentials</dt>
            <dd>PMP. MSc Project Management.</dd>
          </div>
        </dl>
      </section>

      <section className="section" id="work" aria-labelledby="work-h">
        <SectionHead num="01" title="Selected work" id="work-h" />
        <p className="section-intro">
          Five case studies, in the order a model meets the work: data, training, evaluation, RL, then a shipped
          product. Client projects are described without names.
        </p>
        <div>
          {caseStudies.map((c) => (
            <article className="entry" key={c.slug}>
              <p className="stage">{c.stage}</p>
              <div>
                <h3>
                  <Link href={`/work/${c.slug}`}>{c.title}</Link>
                </h3>
                <p className="meta mono">
                  {c.role} / {c.period} / {c.stack.slice(0, 4).join(", ")}
                </p>
                <p className="summary">{c.outcome}</p>
                {c.status ? <p className="status">{c.status}</p> : null}
                <Link className="more link" href={`/work/${c.slug}`}>
                  Read the case study<span className="sr-only">: {c.title}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="split" style={{ marginTop: "var(--space-6)" }}>
          <h3 className="mono muted">Side builds</h3>
          <ul className="prose">
            {sideBuilds.map((s) => (
              <li key={s.name}>
                <strong>{s.name}.</strong> {s.detail}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="lifecycle" aria-labelledby="lifecycle-h">
        <SectionHead num="02" title="Across the model lifecycle" id="lifecycle-h" />
        <p className="section-intro">
          I do not train the models. I build what goes into training and what measures what comes out, and I
          have shipped software to production. This is where my work sits along the way.
        </p>
        <ol className="lifecycle">
          {lifecycle.map((s) => (
            <li key={s.stage} className={s.core ? "is-core" : undefined}>
              <p className="stage-name">{s.stage}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <Link className="link" href={s.href}>
                {s.link}
              </Link>
            </li>
          ))}
        </ol>
        <p className="legend">
          <span className="dot" aria-hidden="true" />
          Filled marker: where most of my work since 2024 has been.
        </p>
      </section>

      <section className="section" id="experience" aria-labelledby="experience-h">
        <SectionHead num="03" title="Experience" id="experience-h" />
        <ol className="timeline">
          {experience.map((r) => (
            <li key={r.company}>
              <p className="when">
                {r.start} to {r.end}
              </p>
              <div>
                <h3>{r.title}</h3>
                <p className="where">
                  {r.company}, {r.place}
                </p>
                <p>{r.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" id="leadership" aria-labelledby="leadership-h">
        <SectionHead num="04" title="Leadership and delivery" id="leadership-h" />
        <p className="section-intro">
          I have led teams in both halves of my career: designers, developers and consultants on client software,
          and contributor teams producing data for AI labs. There I started with pods of up to 8 and went on to
          calibrate the output of teams of up to 80, depending on the project. This is how I run that work.
        </p>
        <ul className="plain-list">
          {delivery.map((d) => (
            <li key={d.label}>
              <p className="label">{d.label}</p>
              <p className="body">{d.body}</p>
            </li>
          ))}
          {credentials.map((c) => (
            <li key={c.title}>
              <p className="label">{c.label}</p>
              <p className="body">
                <strong>{c.title}</strong>
                <br />
                <span className="muted">{c.detail}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" id="notes" aria-labelledby="notes-h">
        <SectionHead num="05" title="Notes" id="notes-h" />
        <ul className="notes-list">
          {notes.map((n) => (
            <li key={n.slug}>
              <p className="when">{n.dateLabel}</p>
              <div>
                <Link href={`/notes/${n.slug}`}>{n.title}</Link>
                <p>{n.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" id="contact" aria-labelledby="contact-h">
        <SectionHead num="06" title="Contact" id="contact-h" />
        <p className="section-intro">
          I am looking for AI engineering roles in training data, evaluation and RL environments, and for
          technical project or program roles leading that kind of work. Remote.
        </p>
        <p className="contact-line">
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <p className="section-intro">
          Also on <a className="link" href={site.links.linkedin}>LinkedIn</a> and{" "}
          <a className="link" href={site.links.github}>GitHub</a>. My resume is{" "}
          <Link className="link" href="/resume">
            on this site
          </Link>{" "}
          and as a <a className="link" href={site.resumePdf}>PDF</a>.
        </p>
      </section>
    </div>
  );
}
