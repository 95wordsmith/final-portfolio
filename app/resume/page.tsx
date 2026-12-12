import type { Metadata } from "next";
import resume from "@/content/resume.json";
import { site } from "@/content/profile";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Anthony Atta-Konadu: AI engineer, training data, evaluations and RL environments. PMP.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <div className="container resume">
      <div className="resume-tools">
        <a className="button" href={site.resumePdf} download>
          Download PDF
        </a>
        <PrintButton />
      </div>

      <h1>{resume.name}</h1>
      <p className="headline">{resume.headline}</p>
      <p className="contact mono">
        {resume.contact.location} / <a href={`mailto:${resume.contact.email}`}>{resume.contact.email}</a> /{" "}
        <a href={`https://${resume.contact.linkedin}`}>{resume.contact.linkedin}</a> /{" "}
        <a href={`https://${resume.contact.github}`}>{resume.contact.github}</a>
      </p>

      <h2>Summary</h2>
      <p>{resume.summary}</p>

      <h2>Skills</h2>
      <ul>
        {resume.skills.map((s) => (
          <li key={s.group}>
            <strong>{s.group}:</strong> {s.items}
          </li>
        ))}
      </ul>

      <h2>Experience</h2>
      {resume.experience.map((r) => (
        <section key={r.company}>
          <h3>
            {r.title}, {r.company}
          </h3>
          <p className="role-meta mono">
            {r.place} / {r.start} to {r.end}
          </p>
          <ul>
            {r.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      ))}

      <h2>Projects</h2>
      <ul>
        {resume.projects.map((p) => (
          <li key={p.name}>
            <strong>{p.name}:</strong> {p.detail}
          </li>
        ))}
      </ul>

      <h2>Education and certification</h2>
      <ul>
        {resume.education.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>
    </div>
  );
}
