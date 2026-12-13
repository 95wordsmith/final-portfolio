import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "Anthony Atta-Konadu: AI engineer in Accra, Ghana. From front-end engineer to senior full-stack engineer to training and evaluating frontier models.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <article className="container">
      <header className="article-head">
        <p className="crumb">About</p>
        <div className="about-head">
          <h1>Software engineer, AI engineer and project manager.</h1>
          <figure className="hero-photo about-photo">
            <Image src="/anthony.webp" alt="Anthony Atta-Konadu, smiling, in a grey suit." width={750} height={900} sizes="200px" />
          </figure>
        </div>
      </header>
      <div className="article-body">
        <section>
          <h2>Where I am</h2>
          <div className="prose">
            <p>
              I live in Accra, Ghana, and work remotely. I am a software engineer, an AI engineer and a certified project manager, and at the moment I do all three on projects for frontier AI labs. My working day overlaps comfortably with Europe and with the US east coast.
            </p>
          </div>
        </section>
        <section>
          <h2>How I got here</h2>
          <div className="prose">
            <p>
              I started in 2018 as a front-end engineer on two e-commerce platforms, where I learned what it
              costs when a page is slow or a payment fails. In 2019 I joined Scratchcode Academy and spent more
              than five years as a senior engineer leading small teams that built client applications end to end: React
              and Next.js in front, Node.js and PostgreSQL behind.
            </p>
            <p>
              Leading those teams is why I studied project management. I finished an MSc at KNUST in 2022 and
              earned the PMP the same year. I wanted to run delivery properly, not by instinct.
            </p>
            <p>
              In 2024 I moved to AI work, and both parts of my background apply to it. Building
              training data and evaluations is software engineering with an unusual customer: every sample,
              rubric and verifier has to be correct, reproducible and checkable by a machine. And producing it
              at volume is a delivery problem, with contributors to onboard, quality gates to hold and a
              research team waiting on the result.
            </p>
          </div>
        </section>
        <section>
          <h2>What I care about</h2>
          <div className="prose">
            <p>
              Measurement you can trust. A model is only as good as the data it learned from and the tests it
              was held to, and both are easy to get subtly wrong. I like the work of closing those gaps: the
              verifier that cannot be satisfied by a confident summary, the rubric two graders read the same
              way, the task that fails a model for a reason you can name.
            </p>
            <p>
              I also care about writing things down. Most quality problems I have seen on teams trace back to a
              rule that lived in someone’s head.
            </p>
          </div>
        </section>
        <section>
          <h2>What I am looking for</h2>
          <div className="prose">
            <p>Three kinds of role, and I would be glad to do any of them:</p>
            <ul>
              <li>
                <strong>Software engineering</strong>: full-stack product work in TypeScript, React, Next.js,
                Node.js and Python.
              </li>
              <li>
                <strong>AI engineering</strong> on training data, evaluation, benchmarks, RL environments or
                agentic systems.
              </li>
              <li>
                <strong>Project or program management</strong> for AI training and evaluation programs, and
                for projects that bring AI into a company’s products and services, where it helps that the
                person running delivery has done the engineering.
              </li>
            </ul>
            <p>
              Remote. The best way to reach me is{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>. My <Link href="/resume">resume is here</Link>.
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}
