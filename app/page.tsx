import Image from "next/image";
import Link from "next/link";
import { AgentLoop } from "@/components/agent-loop";
import { SectionHead } from "@/components/blocks";
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  RoleAi,
  RoleProject,
  RoleSoftware,
  StageData,
  StageDeploy,
  StageEval,
  StageRl,
  StageTraining,
} from "@/components/icons";
import { caseStudies } from "@/content/work";
import { notes } from "@/content/notes";
import { credentials, experience, site } from "@/content/profile";

const roles = [
  {
    Icon: RoleSoftware,
    name: "Software engineer",
    text: "Full-stack web applications since 2018, from data model to deployment. I have led the teams that shipped them and I still write the code.",
    proof: ["React, Next.js, Node.js, TypeScript, Python", "PostgreSQL, MongoDB, Redis, Docker", "E-commerce, client applications, an ERP"],
    href: "/work/erp-solar-company",
    link: "A product I shipped",
  },
  {
    Icon: RoleAi,
    name: "AI engineer",
    text: "I build the training data, evaluations and RL environments that frontier AI labs use to improve their models and AI agents.",
    proof: ["Fine-tuning datasets and agent trajectories", "Rubrics, benchmarks, LLM-as-judge", "RL environment tasks and state verifiers"],
    href: "/work/rl-environment-state-verifiers",
    link: "How I build verifiers",
  },
  {
    Icon: RoleProject,
    name: "Project manager",
    text: "I run AI training and evaluation programs, and projects that bring AI into a company’s products and services.",
    proof: ["PMP, MSc Project Management", "Teams from 5 to 80 people", "Playbooks, onboarding, quality gates"],
    href: "#leadership",
    link: "How I run delivery",
  },
];

const lifecycle = [
  {
    stage: "Data",
    Icon: StageData,
    title: "Datasets and guidelines",
    text: "Fine-tuning samples from real repositories, chart-to-code pairs, annotation guidelines and the review gates around them.",
    href: "/work/fine-tuning-data-code-assistant",
    link: "Code-assistant data",
    core: true,
  },
  {
    stage: "Training",
    Icon: StageTraining,
    title: "Trajectories and feedback",
    text: "ReAct tool-use trajectories, corrected model turns, and ranked comparisons that feed reward models.",
    href: "/work/agent-trajectories-tool-use",
    link: "Agent trajectories",
    core: true,
  },
  {
    stage: "Evaluation",
    Icon: StageEval,
    title: "Rubrics and benchmarks",
    text: "Binary rubrics, failure taxonomies, difficulty measured by repeated runs, coding and web-agent evaluations.",
    href: "/work/rubrics-and-agent-evals",
    link: "Rubrics and evals",
    core: true,
  },
  {
    stage: "RL",
    Icon: StageRl,
    title: "Environments and verifiers",
    text: "Tasks on simulated platforms, SQL state verifiers, JSON test harnesses, tool-call sequence checks.",
    href: "/work/rl-environment-state-verifiers",
    link: "State verifiers",
    core: true,
  },
  {
    stage: "Deployment",
    Icon: StageDeploy,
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
        <div className="hero-text">
          <h1 id="hero-name">{site.name}</h1>
          <p className="positioning">
            Software engineer, AI engineer and project manager.
          </p>
          <p className="specifics">
            I have shipped web applications since 2018, built the{" "}
            <strong>training data, evaluations and RL environments</strong> that frontier AI labs use to improve
            their models, and led the teams that deliver both. I can take any of the three seats:{" "}
            <strong>write the software</strong>, <strong>do the AI engineering</strong>, or{" "}
            <strong>run the project</strong>.
          </p>
          <div className="actions">
            <a className="button" href="#work">
              View work <ArrowDown />
            </a>
            <Link className="button button--quiet" href="/resume">
              Resume <ArrowRight />
            </Link>
          </div>
        </div>
        <figure className="hero-photo">
          <Image
            src="/anthony.webp"
            alt="Anthony Atta-Konadu, smiling, in a grey suit."
            width={750}
            height={900}
            priority
            sizes="(max-width: 760px) 132px, 340px"
          />
        </figure>
        <dl className="hero-facts">
          <div>
            <dt>Roles</dt>
            <dd>Software Engineer. AI Engineer. Project Manager.</dd>
          </div>
          <div>
            <dt>Based</dt>
            <dd>
              Accra, Ghana.{" "}
              <span className="available">
                <span className="pulse" aria-hidden="true" />
                Open to remote roles
              </span>
            </dd>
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

      <section className="section" id="roles" aria-labelledby="roles-h">
        <SectionHead num="01" title="What I do" id="roles-h" />
        <p className="section-intro">
          Three roles, one person. I have the experience and the qualifications for each, and each makes me
          better at the other two.
        </p>
        <ul className="roles" data-reveal>
          {roles.map((r) => (
            <li key={r.name}>
              <span className="role-icon" aria-hidden="true">
                <r.Icon />
              </span>
              <h3>{r.name}</h3>
              <p>{r.text}</p>
              <ul className="role-proof mono">
                {r.proof.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Link className="link" href={r.href}>
                {r.link} <ArrowRight />
              </Link>
            </li>
          ))}
        </ul>
        <AgentLoop />
      </section>

      <section className="section" id="work" aria-labelledby="work-h">
        <SectionHead num="02" title="Selected work" id="work-h" />
        <p className="section-intro">
          Five case studies, in the order a model meets the work: data, training, evaluation, RL, then a shipped
          product. Client projects are described without names.
        </p>
        <div>
          {caseStudies.map((c) => (
            <article className="entry" key={c.slug} data-reveal>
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
                  Read the case study<span className="sr-only">: {c.title}</span> <ArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="lifecycle" aria-labelledby="lifecycle-h">
        <SectionHead num="03" title="Across the model lifecycle" id="lifecycle-h" />
        <p className="section-intro">
          I do not train the models. I build what goes into training and what measures what comes out, and I
          have shipped software to production. This is where my work sits along the way.
        </p>
        <ol className="lifecycle" data-reveal>
          {lifecycle.map((s) => (
            <li key={s.stage} className={s.core ? "is-core" : undefined}>
              <p className="stage-name">
                <s.Icon /> {s.stage}
              </p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <Link className="link" href={s.href}>
                {s.link} <ArrowRight />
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
        <SectionHead num="04" title="Experience" id="experience-h" />
        <ol className="timeline">
          {experience.map((r) => (
            <li key={r.company} data-reveal>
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
        <SectionHead num="05" title="Leadership and delivery" id="leadership-h" />
        <p className="section-intro">
          I have led teams in both halves of my career: designers, developers and consultants on client software,
          and contributor teams producing data for AI labs. There I started with pods of up to 8 and went on to
          calibrate the output of teams of up to 80, depending on the project. This is how I run that work.
        </p>
        <ul className="plain-list">
          {delivery.map((d) => (
            <li key={d.label} data-reveal>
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
        <SectionHead num="06" title="Notes" id="notes-h" />
        <ul className="notes-list">
          {notes.map((n) => (
            <li key={n.slug} data-reveal>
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
        <SectionHead num="07" title="Contact" id="contact-h" />
        <p className="section-intro">
          I am open to software engineering, AI engineering and project management roles, including managing
          AI training programs and AI integration projects. Remote.
        </p>
        <p className="contact-line" data-reveal>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <ul className="contact-links" data-reveal>
          <li>
            <a href={`mailto:${site.email}`}>
              <Mail /> Email
            </a>
          </li>
          <li>
            <a href={site.links.linkedin}>
              <Linkedin /> LinkedIn
            </a>
          </li>
          <li>
            <a href={site.links.github}>
              <Github /> GitHub
            </a>
          </li>
          <li>
            <a href={site.resumePdf}>
              <Download /> Resume (PDF)
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
