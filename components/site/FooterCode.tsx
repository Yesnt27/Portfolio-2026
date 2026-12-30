"use client";

import { useEffect, useRef, useState } from "react";

type Part = { text: string; tone?: "amber" | "amber-soft" };
/* `exec` names the two lines FooterLab.tsx really runs. */
export type ExecLine = "check" | "iterate";
type Line = { parts: Part[]; indent?: boolean; dim?: boolean; gapBefore?: number; exec?: ExecLine };

/*
  The pseudo-code from the Figma footer (837:937, nodes around 837:1190), line
  for line: 12px on a 15px line. "Dim" lines are the 58%-opacity block;
  indented lines sit 40px in (braces at x=142, body at x=182). `gapBefore` is
  the frame's extra space above a line; negative where a brace tucks up under
  the line before it.
*/
const LINES: Line[] = [
  { parts: [{ text: "enum ", tone: "amber" }, { text: "Activity", tone: "amber-soft" }], dim: true },
  { parts: [{ text: "{" }], gapBefore: 17 },
  { parts: [{ text: "Designing in Figma" }], indent: true, dim: true, gapBefore: 6 },
  { parts: [{ text: "time = null;" }], indent: true, dim: true },
  { parts: [{ text: "" }], indent: true },
  { parts: [{ text: "final String time;" }], indent: true, dim: true },
  { parts: [{ text: "Activity(String time) this.time = time;" }], indent: true, dim: true },
  { parts: [{ text: "}" }], gapBefore: -6 },
  { parts: [{ text: "@Override" }], indent: true, gapBefore: 2 },
  { parts: [{ text: "public Product design(Product product) {" }], indent: true },
  { parts: [{ text: "Insight why = research(problem);" }], indent: true },
  { parts: [{ text: "Prototype draft = sketch(why);" }], indent: true },
  { parts: [{ text: "" }], indent: true },
  { parts: [{ text: "while (!draft.feelsIntuitive()) {" }], indent: true, exec: "check" },
  { parts: [{ text: "draft = iterate(draft);" }], indent: true, exec: "iterate" },
  { parts: [{ text: "}" }], gapBefore: 5 },
];

const TOTAL = LINES.reduce((sum, line) => sum + line.parts.reduce((s, p) => s + p.text.length, 0) + 1, 0);
const MS_PER_CHAR = 16;

const toneClass = { amber: "text-amber", "amber-soft": "text-amber-soft" } as const;

type FooterCodeProps = {
  className?: string;
  /* The line running right now: it lights up, with a ► in the margin. */
  executing?: ExecLine | null;
};

export default function FooterCode({ className = "", executing = null }: FooterCodeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState(TOTAL);
  const [running, setRunning] = useState(false);
  /* Set once the loop is run: the typing jumps to the end and stays there. */
  const skipped = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* Start hidden only once JS is here, so no-JS visitors still see the code. */
    setTyped(0);
    let frame = 0;
    let start = 0;

    const step = (time: number) => {
      if (skipped.current) return;
      if (!start) start = time;
      const next = Math.min(TOTAL, Math.floor((time - start) / MS_PER_CHAR));
      setTyped(next);
      if (next < TOTAL) frame = requestAnimationFrame(step);
      else setRunning(false);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setRunning(true);
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.35 },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  /* Running the loop before the code has finished typing would light up a
     line that isn't there yet, so show the rest at once. */
  useEffect(() => {
    if (!executing) return;
    skipped.current = true;
    setTyped(TOTAL);
    setRunning(false);
  }, [executing]);

  const caret = (
    <span
      className={`ml-[0.1em] inline-block h-[1.05em] w-[0.58em] translate-y-[0.16em] bg-amber-soft ${
        running ? "" : "caret-blink"
      }`}
    />
  );

  /* Each line costs its characters plus one "newline" tick. */
  let cursor = 0;

  return (
    <div ref={rootRef} className={className}>
      <p className="sr-only">
        A pseudo-code take on how I design: research the problem, sketch, and iterate until the
        draft feels intuitive.
      </p>
      <pre
        aria-hidden="true"
        className="font-pixel text-[12px] leading-[15px] text-white"
      >
        {LINES.map((line, index) => {
          const lineStart = cursor;
          const lineLength = line.parts.reduce((s, p) => s + p.text.length, 0);
          cursor += lineLength + 1;
          const last = index === LINES.length - 1;
          /* The caret lives on the line being typed (or the last line once done). */
          const caretHere = typed >= lineStart && (typed <= lineStart + lineLength || (last && typed >= TOTAL));
          let offset = lineStart;
          const live = line.exec !== undefined && line.exec === executing;
          return (
            <span
              key={index}
              className={`relative block min-h-[15px] ${line.indent ? "pl-[40px]" : ""} ${live ? "text-amber-soft" : ""}`}
              style={line.gapBefore ? { marginTop: line.gapBefore } : undefined}
            >
              {live && <span className="absolute left-[24px] text-amber">►</span>}
              {line.parts.map((part, partIndex) => {
                const shown = Math.max(0, Math.min(part.text.length, typed - offset));
                const partEnd = offset + part.text.length;
                const isLastPart = partIndex === line.parts.length - 1;
                const done = last && typed >= TOTAL;
                const caretInPart =
                  caretHere &&
                  (done
                    ? isLastPart
                    : typed >= offset && typed - offset < part.text.length + (isLastPart ? 1 : 0));
                offset = partEnd;
                const tone = part.tone ? toneClass[part.tone] : "";
                return (
                  <span key={partIndex} className={`${tone} ${line.dim ? "opacity-58" : ""}`}>
                    {part.text.slice(0, shown)}
                    {caretInPart && caret}
                    <span className="invisible">{part.text.slice(shown)}</span>
                  </span>
                );
              })}
            </span>
          );
        })}
      </pre>
    </div>
  );
}
