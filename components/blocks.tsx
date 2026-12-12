import Image from "next/image";

type Step = string | { text: string; gate?: boolean };

/** A small flow diagram: boxes joined by hairlines. Wraps on narrow screens. */
export function Flow({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <figure>
      <ol className="flow" aria-label={label}>
        {steps.map((step, i) => {
          const s = typeof step === "string" ? { text: step } : step;
          return (
            <li key={i} className={s.gate ? "is-gate" : undefined}>
              <span>{s.text}</span>
            </li>
          );
        })}
      </ol>
      <figcaption className="caption">
        {label}. Outlined in colour: a check that must pass.
      </figcaption>
    </figure>
  );
}

export function Figure(props: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}) {
  return (
    <figure className="figure">
      <Image
        src={props.src}
        alt={props.alt}
        width={props.width}
        height={props.height}
        sizes="(max-width: 760px) 100vw, 720px"
      />
      <figcaption>{props.caption}</figcaption>
    </figure>
  );
}

export function SectionHead({ num, title, id }: { num: string; title: string; id: string }) {
  return (
    <div className="section-head">
      <span className="num" aria-hidden="true">
        {num}
      </span>
      <h2 id={id}>{title}</h2>
    </div>
  );
}
