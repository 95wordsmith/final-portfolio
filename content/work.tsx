import type { ReactNode } from "react";
import { Figure, Flow } from "@/components/blocks";

/*
 * Case studies, ordered by pillar weight: data and training first, then
 * evaluation, RL environments, and product implementation.
 *
 * Client work is described generically on purpose. Do not add client, lab,
 * model-version or internal tool names here without checking the NDA.
 */

export type Stage = "Data and training" | "Evaluation" | "RL environments" | "Deployment";

export type CaseStudy = {
  slug: string;
  stage: Stage;
  title: string;
  outcome: string;
  role: string;
  period: string;
  stack: string[];
  status?: string;
  /** Shown under the lede. Client projects were team efforts. */
  team?: string;
  sections: { heading: string; body: ReactNode }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "fine-tuning-data-code-assistant",
    team: "Team project. This page covers the method and the parts I worked on.",
    stage: "Data and training",
    title: "Fine-tuning data for a code assistant, verified by execution",
    outcome:
      "Training samples cut from real repositories, each one shipped with tests that pass on the reference solution and fail on the model’s own flawed attempt.",
    role: "Dataset author, then reviewer and pod lead",
    period: "2024 to 2025",
    stack: ["Python", "JavaScript/TypeScript", "Docker", "unit-test frameworks"],
    sections: [
      {
        heading: "Context",
        body: (
          <>
            <p>
              A frontier AI lab was fine-tuning a code assistant to make accurate changes inside
              existing codebases from a natural-language request. Synthetic toy problems were not
              going to get it there. The training data had to come from real repositories, with all
              their conventions, helper modules and half-documented behaviour.
            </p>
          </>
        ),
      },
      {
        heading: "The problem",
        body: (
          <>
            <p>
              Supervised fine-tuning (SFT) data is only worth its cost if it teaches the model
              something it cannot already do, and if every sample is provably correct. A sample the
              model already solves adds nothing. A sample with a subtly wrong reference solution
              teaches the wrong thing with full confidence.
            </p>
          </>
        ),
      },
      {
        heading: "What I built",
        body: (
          <>
            <p>
              Each sample starts from a pinned commit of an open-source repository. I remove a
              function, class or block, and replace it with a prompt that says what the code must
              do, its inputs and its return type, and never how. Then the current model attempts
              it with the surrounding files as context.
            </p>
            <ul>
              <li>
                <strong>Adversarial filter.</strong> If the model’s output matches the original
                behaviour, the sample is dropped and I pick another block. Only failures are kept.
              </li>
              <li>
                <strong>Discriminating tests.</strong> I write at least five unit tests that pass on
                the reference solution and fail on the flawed one, then add more so a different
                wrong answer cannot slip through.
              </li>
              <li>
                <strong>Hermetic packaging.</strong> The repository, tests and a single test entry
                point go into a Docker image built for one fixed platform. The test script touches
                no network and pulls no dependencies at run time.
              </li>
            </ul>
            <Flow
              label="Sample pipeline"
              steps={[
                "pinned commit",
                "remove block",
                "write what-not-how prompt",
                { text: "model attempts", gate: true },
                "keep failures only",
                { text: "tests: pass gold, fail flawed", gate: true },
                "Docker image",
              ]}
            />
            <p>
              I also built multi-turn, repository-level problems the other way round: start from a
              working codebase, remove a related set of features together with their tests, then
              rebuild them as a sequence of instruction, reference commit and test commit. Keeping
              tests in their own commit means they act as a held-out check on each step.
            </p>
          </>
        ),
      },
      {
        heading: "How I verified it",
        body: (
          <>
            <p>
              Every image is checked from the outside: load it, run the test entry point against
              the reference solution, run it again against the flawed solution, and keep both
              results as evidence with the sample. Before blaming the model for a miss, I re-read
              the prompt for anything left unsaid. An under-specified prompt is a data defect, not
              a model failure.
            </p>
          </>
        ),
      },
      {
        heading: "Outcome",
        body: (
          <>
            <p>
              The lab received samples it could execute, not just read. Each one records the exact
              file and line range of the removed block, so it can be re-inserted and re-scored
              mechanically. After authoring, I moved into reviewing other contributors’ samples and
              leading a pod through the same quality gates.
            </p>
          </>
        ),
      },
      {
        heading: "Lessons",
        body: (
          <>
            <ul>
              <li>Data that targets observed failures is worth more than data that covers a topic.</li>
              <li>
                A test suite that only fails on one known wrong answer is weak. Cover the reference
                solution’s branches.
              </li>
              <li>
                Prompts that explain the implementation leak the answer. State the contract and stop.
              </li>
            </ul>
          </>
        ),
      },
    ],
  },
  {
    slug: "agent-trajectories-tool-use",
    team: "Team project. This page covers the method and the parts I worked on.",
    stage: "Data and training",
    title: "Agent trajectories that teach tool use, one grounded step at a time",
    outcome:
      "Multi-turn ReAct trajectories executed against stateful environments, where every claim in the final answer traces back to a real tool output.",
    role: "Trajectory author, reviewer, guideline co-author",
    period: "2025 to 2026",
    stack: ["ReAct", "function calling", "JSON schemas", "stateful mock APIs", "web and desktop environments"],
    sections: [
      {
        heading: "Context",
        body: (
          <>
            <p>
              Assistant models learn tool use from examples of it done well: when to look
              something up first, which calls can run in parallel, what to do when a tool returns
              an error, and how to report back without inventing anything. I wrote those examples
              for enterprise assistants working across simulated business platforms, and for web
              agents working in WebArena-style and OSWorld-style environments.
            </p>
          </>
        ),
      },
      {
        heading: "The problem",
        body: (
          <>
            <p>
              It is easy to produce trajectories that hit the required number of turns and tool
              calls and still teach nothing. Scripted prompts (&ldquo;first do this, then
              that&rdquo;), fabricated tool outputs, verification steps added for show, and
              reasoning that reads like a template all pass a casual review.
            </p>
          </>
        ),
      },
      {
        heading: "What I built",
        body: (
          <>
            <p>
              Each trajectory follows the ReAct pattern (reason, act, observe) and is executed for
              real against a private copy of a seeded database, so the outputs are what the tools
              actually returned.
            </p>
            <pre className="code" tabIndex={0}>
              <code>{`turn
  user_input
  step
    reason        internal: which tool, which parameters, where each value came from
                  user-facing: what is being done, in business terms, no IDs
    action        sequential | parallel   calls: [ call_id, tool_name, tool_input ]
    tool_output   copied from the executed call, never paraphrased
    observation   facts and identifiers that later steps depend on
  final_response  every fact here appeared in an observation above`}</code>
            </pre>
            <ul>
              <li>
                <strong>Dependency map first.</strong> Before writing a step I list what must be
                fetched before anything can be changed. Most of a trajectory’s quality is decided
                here.
              </li>
              <li>
                <strong>Difficulty from the task, not the wording.</strong> Missing information,
                real constraints and tool errors make a task hard. Awkward phrasing does not.
              </li>
              <li>
                <strong>Honest failure recovery.</strong> Recovery examples use real errors,
                timeouts and permission problems. Passing a bad parameter on purpose teaches the
                model that its own reasoning was wrong.
              </li>
              <li>
                <strong>Corrections that carry a diagnosis.</strong> Where a model’s turn was wrong,
                I labelled the error against a 14-label taxonomy, wrote a critique, and supplied
                the corrected reasoning and tool call.
              </li>
            </ul>
          </>
        ),
      },
      {
        heading: "How I verified it",
        body: (
          <>
            <p>
              Structured call IDs make each trajectory machine-checkable. State-changing calls are
              verified against the database afterwards: the right record changed, and nothing else
              did. A final self-check walks the answer sentence by sentence and finds the
              observation each one came from.
            </p>
          </>
        ),
      },
      {
        heading: "Outcome",
        body: (
          <>
            <p>
              Trajectories went through reviewer and calibrator gates before delivery to the lab’s
              research team. The rules I kept correcting in review went into the annotation
              guidelines I co-authored, so the next contributor started from them.
            </p>
          </>
        ),
      },
      {
        heading: "Lessons",
        body: (
          <>
            <ul>
              <li>Meet realism first, then check the minimum counts. Never the reverse.</li>
              <li>
                Keep the reasoning channel and the user-facing channel separate. Tool names and IDs
                belong in the first only.
              </li>
              <li>
                Guidelines change as the client’s requirements change. Keep a changelog and mark
                old rules as deprecated instead of deleting them.
              </li>
            </ul>
          </>
        ),
      },
    ],
  },
  {
    slug: "rubrics-and-agent-evals",
    team: "Team project. This page covers the method and the parts I worked on.",
    stage: "Evaluation",
    title: "Rubrics and evaluations that say why an agent failed",
    outcome:
      "Binary rubrics tied to a two-level failure taxonomy, calibrated by repeated runs, so a failed task points at a specific weakness.",
    role: "Eval and rubric designer, rater on coding-agent runs, reviewer",
    period: "2025 to 2026",
    stack: ["rubric design", "LLM-as-judge", "pass@k", "SWE-style tasks (Python, JS/TS)", "terminal-style tasks"],
    sections: [
      {
        heading: "Context",
        body: (
          <>
            <p>
              I worked on two kinds of evaluation. The first measured tool-using assistants on
              simulated enterprise platforms, graded by rubrics with a language model as judge. The
              second was human evaluation of coding agents on software-engineering and
              command-line tasks, where the ranking between runs fed a reward model.
            </p>
          </>
        ),
      },
      {
        heading: "The problem",
        body: (
          <>
            <p>
              A pass rate on its own is not much use to a research team. They need to know which
              capability broke. And a rubric that two graders read differently produces noise that
              looks like signal.
            </p>
          </>
        ),
      },
      {
        heading: "What I built",
        body: (
          <>
            <p>For the tool-use evaluations, each task carries a set of rubric items with strict rules:</p>
            <ul>
              <li>
                <strong>Binary and absolute.</strong> Each item is a yes or no question about this
                response alone, naming the exact tool and parameter it concerns.
              </li>
              <li>
                <strong>Mapped to a taxonomy.</strong> Every item is tagged with one of six
                capability areas (tool selection, parameter construction, multi-step chaining,
                error recovery, grounded final answer, instruction following) and a specific
                failure mode beneath it, such as a skipped prerequisite lookup.
              </li>
              <li>
                <strong>Proven on the reference.</strong> Every item must pass on the golden
                trajectory. If it does not, the rubric is wrong, not the model.
              </li>
              <li>
                <strong>Difficulty measured, not guessed.</strong> Each task is run several times
                and labelled easy, medium or hard from its actual pass rate.
              </li>
            </ul>
            <p>
              For the coding-agent work, I compared blinded runs from the same repository and
              request across ten dimensions, including core functionality, instruction following,
              use of codebase context, safety of actions, and honesty: did the agent’s final
              message claim something its own tool output contradicts? Each comparison produced
              per-dimension ratings, an overall score, a ranking and a written rationale citing
              steps in the trajectory.
            </p>
          </>
        ),
      },
      {
        heading: "How I verified it",
        body: (
          <>
            <p>
              The test for a rubric item is whether an independent reviewer, given only the
              response and the item, reaches the same verdict. Items that fail that test get
              rewritten. On the human-evaluation side, a ranking that disagreed with its own
              scores was flagged, and every submission went through a quality reviewer.
            </p>
          </>
        ),
      },
      {
        heading: "Outcome",
        body: (
          <>
            <p>
              Evaluation results that a research team can act on: not only that a model failed a
              task, but that it failed on parameter construction after a correct tool choice, in
              tasks of measured difficulty.
            </p>
          </>
        ),
      },
      {
        heading: "Lessons",
        body: (
          <>
            <ul>
              <li>Put the hard judgment into the task design so the grader’s job is simple.</li>
              <li>
                Write negative constraints so the expected answer is explicit. &ldquo;Did not send
                the email before confirming&rdquo; is clearer than a double negative.
              </li>
              <li>
                Keep process efficiency and code efficiency as separate dimensions. They fail
                independently.
              </li>
            </ul>
            <p>
              More on this in the note{" "}
              <a href="/notes/what-makes-a-rubric-gradeable">What makes a rubric gradeable</a>.
            </p>
          </>
        ),
      },
    ],
  },
  {
    slug: "rl-environment-state-verifiers",
    team: "Team project. This page covers the method and the parts I worked on.",
    stage: "RL environments",
    title: "RL environment tasks with verifiers that check state, not stories",
    outcome:
      "Agent tasks on simulated enterprise platforms, scored by SQL checks on the final database state and run against Claude, GPT and Gemini models.",
    role: "Task and verifier engineer, pod lead",
    period: "2025 to 2026",
    stack: ["SQL", "SQLite", "JSON test harnesses", "tool-call validators", "Docker", "Python"],
    sections: [
      {
        heading: "Context",
        body: (
          <>
            <p>
              An RL environment for agents needs three things: a world with state, tasks worth
              doing in it, and a reward the agent cannot earn by accident. I built tasks and
              verifiers for non-UI environments that simulate enterprise platforms such as
              helpdesk, messaging and HR systems. The agent works only through tool calls, and the
              database is the ground truth.
            </p>
          </>
        ),
      },
      {
        heading: "The problem",
        body: (
          <>
            <p>
              An agent can write a confident summary of work it never did. If the reward reads the
              summary, the agent learns to write summaries. The opposite failure is quieter and
              worse: a verifier too weak to notice a wrong result inflates the pass rate, and
              nobody finds out except by accident.
            </p>
          </>
        ),
      },
      {
        heading: "What I built",
        body: (
          <>
            <p>
              Each task is a prompt that names things the way a user would (no backend IDs), a
              golden trajectory built by executing the tools by hand, and a set of verifiers.
            </p>
            <pre className="code" tabIndex={0}>
              <code>{`{
  "type": "database_state",
  "sql_query": "SELECT COUNT(*) FROM tickets
                WHERE subject = 'Refund request: order 4471'
                  AND status = 'escalated' AND assignee_group = 'Billing'",
  "comparison_type": "equals",
  "expected_value": 1
}`}</code>
            </pre>
            <p className="caption">Illustrative verifier. Names and values are invented.</p>
            <ul>
              <li>
                <strong>State verifiers.</strong> One SQL check for every tool call that changes the
                database, keyed on what the prompt names and never on IDs generated during the run.
              </li>
              <li>
                <strong>Sequence validators.</strong> Where order matters (look up before you
                modify), a check on the tool-call sequence.
              </li>
              <li>
                <strong>JSON test harnesses.</strong> Prompt, context, verifiers and expected
                values in one file that runs the task against several models and reports per
                verifier.
              </li>
              <li>
                <strong>Model-breaking prompts.</strong> Tasks designed to find real weaknesses,
                run three times each against Claude, GPT and Gemini models.
              </li>
            </ul>
            <Flow
              label="Task life cycle"
              steps={[
                "seed database",
                "execute golden path by hand",
                "write verifiers on resulting state",
                { text: "verifiers fail on untouched seed", gate: true },
                "run 3 models x 3",
                { text: "triage: agent, tool or task", gate: true },
              ]}
            />
          </>
        ),
      },
      {
        heading: "How I verified it",
        body: (
          <>
            <p>
              Two checks before any model sees a task. The verifiers must pass on the database
              left by the golden trajectory, and they must fail on the untouched seed. Then every
              model failure is triaged: a mistake in the prompt or a broken tool gets fixed and
              does not count. Only genuine agent errors (a hallucinated value, the wrong tool, a
              skipped step) make a task model-breaking.
            </p>
          </>
        ),
      },
      {
        heading: "Outcome",
        body: (
          <>
            <p>
              Tasks delivered with their evidence: prompt, taxonomy labels, golden trajectory,
              verifiers and the record of repeated runs. As pod lead I took contributors through
              the same pipeline, from onboarding to calibrated delivery.
            </p>
          </>
        ),
      },
      {
        heading: "Lessons",
        body: (
          <>
            <ul>
              <li>Accept any valid path if the end state is right. The golden path is one answer, not the standard.</li>
              <li>Be strict on data and policy, tolerant on phrasing.</li>
              <li>
                For every verifier set, name a behaviour that would pass all checks while missing
                the goal. If you can, the set is incomplete.
              </li>
            </ul>
            <p>
              More in the note{" "}
              <a href="/notes/designing-state-verifiers">
                Designing a state verifier an agent cannot talk its way past
              </a>
              .
            </p>
          </>
        ),
      },
    ],
  },
  {
    slug: "erp-solar-company",
    stage: "Deployment",
    title: "An ERP for a solar-energy company",
    outcome:
      "Projects, invoices, staff records and revenue reporting in one role-controlled web application.",
    role: "Sole engineer: data model, API, interface, deployment",
    period: "Oct 2023 to Jun 2024",
    stack: ["Next.js", "Prisma", "PostgreSQL", "NextAuth", "Recharts", "TanStack Table", "Vercel"],
    status: "Live demo retired",
    sections: [
      {
        heading: "Context",
        body: (
          <>
            <p>
              An ERP built for a small solar-energy company to keep its jobs, long-term projects,
              invoices and staff records in one place, with revenue reporting over any date range.
              The public version described here is a clone of that system running on demo data.
            </p>
            <p>
              The hosted demo is no longer running, so there is no link to it here. The screenshot
              and recording below are from the working system, and the{" "}
              <a href="https://github.com/95wordsmith/erp-app-iskus">source is on GitHub</a>.
            </p>
          </>
        ),
      },
      {
        heading: "What I built",
        body: (
          <>
            <ul>
              <li>
                <strong>Dashboard.</strong> Revenue and project counts split by job and long-term
                project, a status breakdown and a monthly revenue chart, all recomputed for the
                selected date range, with export to Excel.
              </li>
              <li>
                <strong>Projects module.</strong> Create, update and delete projects, attach
                invoices, and filter and sort the table by any column.
              </li>
              <li>
                <strong>Staff and settings.</strong> Staff profiles, user creation, password
                changes and two roles with different permissions.
              </li>
            </ul>
            <Figure
              src="/work/iskus-dashboard.jpg"
              width={1280}
              height={670}
              alt="ERP dashboard showing total revenue, counts of jobs and projects, a status pie chart and a monthly revenue bar chart for a selected date range."
              caption="Dashboard for a selected date range. Demo data."
            />
          </>
        ),
      },
      {
        heading: "Architecture",
        body: (
          <>
            <p>
              A single Next.js application using the App Router. Route handlers expose a small REST
              API over Prisma and PostgreSQL. Three models carry the system: users with a role,
              their profiles, and projects with a type, a status, an amount and an invoice
              reference.
            </p>
            <Flow
              label="Request path"
              steps={[
                "browser",
                { text: "NextAuth middleware on /dashboard", gate: true },
                "route handlers",
                "Prisma",
                "PostgreSQL",
              ]}
            />
            <p>
              Authentication is NextAuth with credentials and bcrypt-hashed passwords. Middleware
              guards every dashboard route, so an unauthenticated request never reaches a page or
              a handler. Invoice files live in Firebase Storage, and only their URLs are stored
              in the database.
            </p>
            <figure className="figure">
              <video
                controls
                preload="none"
                poster="/work/iskus-dashboard.jpg"
                width={960}
                height={456}
                aria-label="Screen recording of the ERP: navigating the dashboard, projects table and staff module."
              >
                <source src="/work/iskus-walkthrough.mp4" type="video/mp4" />
              </video>
              <figcaption>Screen recording of the working system, 75 seconds, no sound.</figcaption>
            </figure>
          </>
        ),
      },
      {
        heading: "Outcome",
        body: (
          <>
            <p>
              One place to see what is open, what has been invoiced, and how revenue moved between
              two dates. The repository holds 106 files across 29 commits.
            </p>
          </>
        ),
      },
      {
        heading: "Lessons",
        body: (
          <>
            <ul>
              <li>
                Guarding routes in middleware, in one place, is easier to reason about than
                checking the session inside every page and handler.
              </li>
              <li>
                Storing invoice files outside the database keeps rows small, but the links can go
                stale. Some did in the demo.
              </li>
              <li>
                A public demo with a shared guest login needs its own seeded database and a reset
                schedule. I would build that in from the start next time.
              </li>
            </ul>
          </>
        ),
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
