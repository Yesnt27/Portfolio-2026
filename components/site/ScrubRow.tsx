"use client";

import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { note, passes, snap, type Draft, type Rule } from "@/lib/draft";

/* Dragging this far covers a rule's whole range. */
const DRAG_PX = 180;

type ScrubRowProps = {
  rule: Rule;
  draft: Draft;
  /* `dragging` lets the card follow the pointer without easing behind it. */
  onChange: (value: number, dragging: boolean) => void;
};

/*
  One line of the draft, e.g. `gap  2px  // cramped`. The whole line is the
  handle: drag it sideways like a number field in Figma, or focus it and use
  the arrow keys. It is a slider to assistive tech. pan-y leaves vertical
  swipes to the page, so it never traps scrolling on a phone.
*/
export default function ScrubRow({ rule, draft, onChange }: ScrubRowProps) {
  const drag = useRef<{ x: number; value: number } | null>(null);
  const value = draft[rule.key];
  const ok = passes(rule, draft);
  const comment = note(rule, draft);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, value };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const moved = ((event.clientX - drag.current.x) / DRAG_PX) * (rule.max - rule.min);
    const next = snap(rule, drag.current.value + moved);
    if (next !== value) onChange(next, true);
  };

  const onPointerEnd = () => {
    drag.current = null;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = {
      ArrowRight: value + rule.step,
      ArrowUp: value + rule.step,
      ArrowLeft: value - rule.step,
      ArrowDown: value - rule.step,
      PageUp: value + rule.step * 5,
      PageDown: value - rule.step * 5,
      Home: rule.min,
      End: rule.max,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onChange(snap(rule, next), false);
  };

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={rule.label}
      aria-valuemin={rule.min}
      aria-valuemax={rule.max}
      aria-valuenow={value}
      aria-valuetext={`${value}, ${comment}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onKeyDown={onKeyDown}
      className="group/row flex h-[20px] cursor-pointer touch-pan-y items-center whitespace-pre select-none focus-visible:outline-amber-soft pointer-coarse:h-[36px]"
    >
      <span className="w-[9ch]">{rule.key}</span>
      <span className="w-[7ch] text-amber underline decoration-dotted underline-offset-[3px] group-hover/row:decoration-solid">
        {value}
        {rule.unit}
      </span>
      <span className={ok ? "text-amber-soft" : "opacity-58"}>{`${ok ? " ♥" : "//"} ${comment}`}</span>
    </div>
  );
}
