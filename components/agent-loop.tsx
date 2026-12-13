import { RoleAi, RoleSoftware, StageData, StageEval } from "./icons";

const steps = [
  { name: "Reason", Icon: RoleAi, tag: "reason ", line: "The user wants the overdue invoices for one customer." },
  { name: "Act", Icon: RoleSoftware, tag: "tool   ", line: "list_invoices(customer_id=42, status=\"overdue\")" },
  { name: "Observe", Icon: StageData, tag: "observe", line: "2 rows returned" },
  { name: "Verify", Icon: StageEval, tag: "verify ", line: "final database state matches expected: PASS" },
];

/**
 * A looping picture of one agent step: reason, call a tool, read the result,
 * then have a verifier check the environment. Pure CSS animation; with reduced
 * motion it renders as a static diagram with the full trace visible.
 * The trace is an invented example, not taken from any client project.
 */
export function AgentLoop() {
  return (
    <figure className="agent" data-reveal>
      <div className="agent-run" aria-hidden="true">
        <span className="agent-track" />
        <span className="agent-dot" />
        <ol className="agent-steps">
          {steps.map((s) => (
            <li key={s.name}>
              <span className="agent-node">
                <s.Icon />
              </span>
              <span className="agent-name">{s.name}</span>
            </li>
          ))}
        </ol>
      </div>
      <pre className="agent-trace" aria-hidden="true">
        {steps.map((s) => (
          <span className="agent-line" key={s.name}>
            <span className="agent-tag">{s.tag}</span> {s.line}
            {"\n"}
          </span>
        ))}
      </pre>
      <figcaption className="caption">
        One agent step: reason, act, observe, then a verifier checks what actually changed. This loop is what I
        write training data, tasks and verifiers for. The trace is an illustration.
      </figcaption>
    </figure>
  );
}
