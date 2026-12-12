import type { ReactNode } from "react";

/*
 * Technical notes. Written from project experience with all client detail
 * removed. Set NOTES_ARE_DRAFTS to false once Anthony has reviewed them.
 */

export const NOTES_ARE_DRAFTS = true;

export type Note = {
  slug: string;
  title: string;
  date: string; // ISO
  dateLabel: string;
  summary: string;
  minutes: number;
  body: ReactNode;
};

export const notes: Note[] = [
  {
    slug: "designing-state-verifiers",
    title: "Designing a state verifier an agent cannot talk its way past",
    date: "2026-12-01",
    dateLabel: "Dec 2026",
    summary:
      "Check the database, not the transcript. Then ask what wrong behaviour would still pass.",
    minutes: 4,
    body: (
      <>
        <p>
          When an agent finishes a task in a simulated environment, there are two things you can
          grade: what it said it did, and what the environment looks like afterwards. Only the
          second is evidence. A state verifier is a query against the final database with an
          expected result, and a task passes when all of its verifiers pass.
        </p>
        <p>That sounds simple. These are the rules I follow to keep it honest.</p>

        <h2>Key on what the prompt names</h2>
        <p>
          A row created during the run gets a new ID every time. A verifier that looks for the ID
          from your own golden run will pass once and fail forever after. Identify new rows by the
          stable attributes the prompt dictates (a title, a recipient, a status), and identify
          existing rows by their seeded ID plus the fields that should have changed.
        </p>

        <h2>Assert the new state, not existence</h2>
        <p>
          &ldquo;A ticket with this subject exists&rdquo; is true before the agent does anything
          if the seed already contains one. Assert the state the task should produce: this
          subject, this status, this assignee. A quick test: every verifier should fail on the
          untouched seed database, unless it is deliberately checking that something was left
          alone.
        </p>

        <h2>Require only what the prompt requires</h2>
        <p>
          The golden trajectory is one valid way to do the task. If it happens to set an optional
          field, and the verifier demands that field, you are now failing agents for correct work.
          A value belongs in a verifier only if the prompt states it or it follows necessarily
          from the prompt.
        </p>

        <h2>Be careful with free text</h2>
        <p>
          Use exact equality only when the prompt dictates the wording. Otherwise check for
          presence. Chains of keyword matches look tolerant but are fragile in both directions:
          they reject good paraphrases and accept nonsense that contains the right words.
        </p>

        <h2>Run the false-pass test</h2>
        <p>
          Too strict a verifier produces a false fail. Someone notices, because a good run was
          marked wrong. Too weak a verifier produces a false pass, and nobody notices, because the
          number went up. So for every task I try to name one behaviour that satisfies every
          verifier while missing the goal: updating the wrong record that shares a name, doing
          half of a two-part request, making the change and then undoing it. If I can name one,
          the verifier set is incomplete.
        </p>

        <h2>Prove it before any model runs</h2>
        <p>
          Replay the golden trajectory on a freshly seeded database and run the verifiers. They
          must pass. Run them on the seed alone. They must fail. This costs nothing and catches
          typos, inverted expectations and arithmetic slips before they turn into a wrong
          conclusion about a model.
        </p>
      </>
    ),
  },
  {
    slug: "what-makes-a-rubric-gradeable",
    title: "What makes a rubric gradeable",
    date: "2026-12-01",
    dateLabel: "Dec 2026",
    summary:
      "If two graders can read an item differently, the disagreement ends up in your results.",
    minutes: 3,
    body: (
      <>
        <p>
          A rubric is a measuring instrument. Most of the bad ones I have reviewed fail the same
          way: they describe quality instead of testing for it. &ldquo;The response handles the
          request appropriately&rdquo; cannot be graded. Two people will score it differently, and
          so will a language model used as a judge on two different days.
        </p>

        <h2>Four properties</h2>
        <ol>
          <li>
            <strong>Binary.</strong> Each item is a yes or no question. Partial credit comes from
            having several items, not from a sliding scale inside one.
          </li>
          <li>
            <strong>Absolute.</strong> The item is about this response alone. It never compares
            with another response or with what a typical answer looks like.
          </li>
          <li>
            <strong>Specific.</strong> It names the tool, the parameter, the value or the sentence
            it concerns. &ldquo;Called the search tool with the customer’s email before updating
            the ticket&rdquo; can be checked against a trajectory. &ldquo;Gathered the right
            context&rdquo; cannot.
          </li>
          <li>
            <strong>Self-contained.</strong> A reviewer holding only the response and the item
            reaches the same verdict as the author. This is the test I apply to every item.
          </li>
        </ol>

        <h2>Where items come from</h2>
        <p>
          Before writing a single item, I pull the constraints out of the system prompt and the
          user request: things that must happen, things that must not, formatting rules, and
          conditions (&ldquo;if the search returns nothing, ask before creating&rdquo;). Each
          constraint becomes at least one item. Negative constraints get phrased so the passing
          answer is obvious.
        </p>

        <h2>The reference must pass</h2>
        <p>
          Every item is run against the golden response. All of them must pass. When one fails,
          either the reference is wrong or the item is, and you have found it before it cost you a
          misread evaluation.
        </p>

        <h2>Tag items so failures mean something</h2>
        <p>
          I tag each item with a capability area, such as tool selection or error recovery, and a
          specific failure mode beneath it, such as a skipped prerequisite lookup. Then a failed
          evaluation is no longer a number. It is a list of named weaknesses a research team can
          count, compare across models and go after.
        </p>

        <h2>Balance</h2>
        <p>
          A rubric the model passes completely tells you nothing, and so does one it fails
          completely. When I see either, I look again at the task before I look at the model.
        </p>
      </>
    ),
  },
  {
    slug: "model-failure-or-task-defect",
    title: "Model failure or task defect? Triage before you count",
    date: "2026-12-01",
    dateLabel: "Dec 2026",
    summary:
      "A failed run has three possible owners. Only one of them is the model.",
    minutes: 3,
    body: (
      <>
        <p>
          When you are building tasks meant to expose model weaknesses, a failed run feels like
          success. It often is not. In my experience, many first-draft
          &ldquo;model-breaking&rdquo; tasks break for reasons that have nothing to do with the
          model.
        </p>

        <h2>Three owners</h2>
        <ul>
          <li>
            <strong>The author.</strong> The prompt was ambiguous, left out something the task
            needs, or contradicts the system prompt. The verifier expects something the prompt
            never asked for.
          </li>
          <li>
            <strong>The environment.</strong> A tool returned an error it should not have, the
            seed data drifted, or the schema the agent was shown does not match the tool’s
            behaviour.
          </li>
          <li>
            <strong>The agent.</strong> It invented a value, picked the wrong tool, skipped a
            step, or claimed to have done something it did not do.
          </li>
        </ul>
        <p>
          Only the third counts. The first two get fixed, and the task is run again.
        </p>

        <h2>Read the trajectory, not the verdict</h2>
        <p>
          The pass or fail tells you which verifier tripped. The trajectory tells you why. I read
          the failing step and the two before it, and ask one question: given exactly what the
          agent had seen at that point, was the right action available and clear? If a careful
          human would have been stuck too, the task is at fault.
        </p>

        <h2>Run it more than once</h2>
        <p>
          One failure is an anecdote. Running each task several times against each model
          separates a stable weakness from a coin flip. The tasks worth keeping are the ones that
          fail consistently for a reason you can name. The same repeated runs give you difficulty
          for free: label a task easy, medium or hard from its measured pass rate, not from how
          hard it felt to write.
        </p>

        <h2>Recovered errors are not failures</h2>
        <p>
          If a tool call fails and the agent retries sensibly and finishes the job, that is the
          behaviour you want. Scoring it as a defect punishes resilience. Report an error only
          when the agent did not recover from it.
        </p>

        <h2>Do not move the goalposts quietly</h2>
        <p>
          It is tempting to loosen a verifier after seeing a model fail it. Sometimes that is
          right, because the verifier was over-strict. But make the change before the run you
          report, record why, and check that the looser version still rejects the wrong outcomes.
          A benchmark that is adjusted after the fact measures the adjuster.
        </p>
      </>
    ),
  },
];

export function getNote(slug: string) {
  return notes.find((n) => n.slug === slug);
}
