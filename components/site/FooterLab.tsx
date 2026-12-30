"use client";

import { useEffect, useState, type CSSProperties } from "react";
import FooterCode, { type ExecLine } from "@/components/site/FooterCode";
import ScrubRow from "@/components/site/ScrubRow";
import Reveal from "@/components/ui/Reveal";
import {
  CARDS,
  FIRST_DRAFT,
  RULES,
  feelsIntuitive,
  inkForContrast,
  iterate,
  messyDraft,
  score,
  type Draft,
  type RuleKey,
} from "@/lib/draft";
import "./footer-lab.css";

/*
  The footer's loop, running. On the left, the pseudo-code; beside it, the
  draft it works on: a small card that starts out wrong in five ways. "run"
  executes the code's own two lines, lighting each one up as it goes, until
  feelsIntuitive() is true. Or drag the numbers and fix it by hand.
  The design rules themselves live in lib/draft.ts.
*/

const CHECK_MS = 420;
const ITERATE_MS = 780;

/* "step" is a single iterate(), without the loop around it. */
type Phase = ExecLine | "step" | null;

/* Everything on the card eases together, except while a number is dragged. */
const EASE_CARD = "transition-[gap,color] duration-500 ease-snap";
const EASE_PART = "transition-[translate,font-size,height,background-color] duration-500 ease-snap";

function Card({
  draft,
  copy,
  fixing,
  eased,
}: {
  draft: Draft;
  copy: (typeof CARDS)[number];
  /* The rule iterate() has just fixed: its element gets a selection box. */
  fixing: RuleKey | null;
  eased: boolean;
}) {
  const ink = inkForContrast(draft.contrast);
  const ease = eased ? EASE_PART : "";
  /* Each line strays by its own share of `align`, so it reads as careless. */
  const stray = (share: number): CSSProperties => ({ translate: `${draft.align * share}px 0` });
  const picked = (...keys: RuleKey[]) =>
    fixing && keys.includes(fixing) ? "outline outline-1 outline-offset-4 outline-amber" : "";

  return (
    <div
      className={`flex w-[212px] flex-col items-start bg-tag p-[16px] font-sans text-[13px] leading-[1.3] ${
        eased ? EASE_CARD : ""
      } ${picked("align", "gap", "contrast")}`}
      style={{ gap: draft.gap, color: ink }}
    >
      <span className={`text-[11px] font-medium ${ease}`} style={stray(1)}>
        {copy.eyebrow}
      </span>
      <span
        className={`leading-[1.1] font-bold whitespace-nowrap ${ease} ${picked("type")}`}
        style={{ ...stray(0.3), fontSize: 13 * draft.type }}
      >
        {copy.title}
      </span>
      <span className={ease} style={stray(-0.4)}>
        {copy.detail}
      </span>
      <span
        className={`grid place-items-center px-[16px] font-bold ${ease} ${picked("target")}`}
        style={{ ...stray(0.7), height: draft.target, backgroundColor: ink }}
      >
        <span className="text-tag">{copy.action}</span>
      </span>
    </div>
  );
}

export default function FooterLab({ className = "" }: { className?: string }) {
  const [draft, setDraft] = useState<Draft>(FIRST_DRAFT);
  const [card, setCard] = useState(0);
  const [phase, setPhase] = useState<Phase>(null);
  const [fixing, setFixing] = useState<RuleKey | null>(null);
  const [eased, setEased] = useState(true);

  const done = feelsIntuitive(draft);
  /* The last check still lights up after the draft passes, but by then the
     button already offers a new one. */
  const running = (phase === "check" || phase === "iterate") && !done;

  const applyIterate = () => {
    const next = iterate(draft);
    setEased(true);
    setFixing(RULES.find((rule) => next[rule.key] !== draft[rule.key])?.key ?? null);
    setDraft(next);
  };

  /* while (!draft.feelsIntuitive()) { draft = iterate(draft); } */
  useEffect(() => {
    if (!phase) return;
    const timer = window.setTimeout(
      () => {
        if (phase === "check" && !feelsIntuitive(draft)) {
          applyIterate();
          setPhase("iterate");
          return;
        }
        setFixing(null);
        setPhase(phase === "iterate" ? "check" : null);
      },
      phase === "check" ? CHECK_MS : ITERATE_MS,
    );
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const halt = () => {
    setPhase(null);
    setFixing(null);
  };

  const onRun = () => {
    if (running) return halt();
    if (done) {
      setEased(true);
      setDraft(messyDraft());
      setCard((current) => (current + 1) % CARDS.length);
      return halt();
    }
    setFixing(null);
    setPhase("check");
  };

  const onStep = () => {
    if (done || running) return;
    applyIterate();
    setPhase("step");
  };

  /* Taking hold of a number takes over from the loop. */
  const onScrub = (key: RuleKey) => (value: number, dragging: boolean) => {
    halt();
    setEased(!dragging);
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const button =
    "h-[30px] cursor-pointer px-[12px] leading-none transition-colors focus-visible:outline-amber-soft pointer-coarse:h-[44px]";

  return (
    /* At 1512: code at x=142 (64px in), panel at x=560, 37px clear of the
       drawing. Down to 1280 the indent and the gap give way first, so the
       panel never gets narrower than its longest line (268px). */
    <div
      className={`footer-lab grid gap-y-[36px] lg:pr-[24px] lg:max-xl:pb-[56px] xl:grid-cols-[345px_minmax(268px,300px)] xl:gap-x-[clamp(36px,calc(37px+(100vw-1290px)*0.1622),73px)] xl:pl-[clamp(0px,calc((100vw-1290px)*0.2883),64px)] ${className}`}
    >
      <FooterCode className="lg:max-xl:pl-[64px]" executing={phase === "step" ? "iterate" : phase} />

      {/* xl: 36px higher than the code, level with the top of the drawing. */}
      <Reveal
        as="section"
        className="grid content-start gap-x-[24px] gap-y-[12px] font-pixel text-[12px] leading-[15px] sm:max-xl:grid-cols-[minmax(0,1fr)_268px] xl:-mt-[36px]"
      >
        <h3 className="sr-only">Play with the loop: fix the draft card</h3>

        <div
          role="img"
          aria-label={`A small draft card reading “${CARDS[card].title}”. ${score(draft)} of ${RULES.length} design checks pass.`}
          className="footer-stage grid h-[220px] place-items-center overflow-hidden border border-white/20"
        >
          <Card draft={draft} copy={CARDS[card]} fixing={fixing} eased={eased} />
        </div>

        <div>
          <p className="opacity-58">{"// drag a number, or run the loop"}</p>
          <div className="mt-[4px]">
            {RULES.map((rule) => (
              <ScrubRow key={rule.key} rule={rule} draft={draft} onChange={onScrub(rule.key)} />
            ))}
          </div>

          <p className="mt-[8px] flex justify-between" aria-live="polite">
            <span>
              feelsIntuitive() → <span className={done ? "text-amber-soft" : "text-amber"}>{String(done)}</span>
              {done && (
                <span aria-hidden="true" className="footer-suits ml-[1ch] text-amber-soft">
                  {["♥", "♣", "♦", "♠"].map((suit) => (
                    <span key={suit}>{suit}</span>
                  ))}
                </span>
              )}
            </span>
            <span>
              {score(draft)}/{RULES.length}
            </span>
          </p>

          <div className="mt-[12px] flex gap-[8px]">
            <button type="button" onClick={onRun} className={`${button} bg-amber text-night hover:bg-amber-soft`}>
              {running ? "■ stop" : done ? "♠ new draft" : "► run"}
            </button>
            {/* aria-disabled, not removed: it would take keyboard focus with it. */}
            <button
              type="button"
              onClick={onStep}
              aria-disabled={done || running}
              className={`${button} border border-white/40 hover:border-amber-soft hover:text-amber-soft aria-disabled:pointer-events-none aria-disabled:opacity-30`}
            >
              step
            </button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
