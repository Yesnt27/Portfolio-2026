/*
  The footer's `while (!draft.feelsIntuitive()) { draft = iterate(draft); }`,
  for real (components/site/FooterLab.tsx). A draft is five numbers describing
  a small card. feelsIntuitive() checks each against a design rule of thumb,
  and iterate() fixes whichever one is furthest off.

  To change what a visitor sees: the rules are RULES, the cards are CARDS.
*/

export type RuleKey = "align" | "gap" | "type" | "contrast" | "target";
export type Draft = Record<RuleKey, number>;

export type Rule = {
  key: RuleKey;
  /* For screen readers; the code shows `key`. */
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  /* The range that passes, and the value iterate() lands on inside it. */
  ok: [number, number];
  goal: number;
  /* Ranges a fresh, messy draft is picked from. Every one has to fail. */
  messy: [number, number][];
  /* The comment after the number: below, inside and above the passing range. */
  notes: { low: string; ok: string; high: string };
};

export const RULES: Rule[] = [
  {
    key: "align",
    label: "Alignment, pixels off the left edge",
    unit: "px",
    min: 0,
    max: 24,
    step: 1,
    ok: [0, 0],
    goal: 0,
    messy: [[10, 20]],
    notes: { low: "one clean edge", ok: "one clean edge", high: "off the grid" },
  },
  {
    key: "gap",
    label: "Spacing between elements in pixels",
    unit: "px",
    min: 0,
    max: 24,
    step: 1,
    ok: [10, 18],
    goal: 14,
    messy: [
      [0, 4],
      [23, 24],
    ],
    notes: { low: "cramped", ok: "room to breathe", high: "drifting apart" },
  },
  {
    key: "type",
    label: "Title size, times the body size",
    unit: "x",
    min: 0.8,
    max: 3,
    step: 0.1,
    ok: [1.6, 2.2],
    goal: 2,
    messy: [
      [0.8, 1.1],
      [2.8, 3],
    ],
    notes: { low: "no hierarchy", ok: "clear title", high: "shouting" },
  },
  {
    /* 4.5:1 is the WCAG AA minimum for body text. */
    key: "contrast",
    label: "Text contrast ratio, to one",
    unit: ":1",
    min: 1.1,
    max: 14,
    step: 0.1,
    ok: [4.5, 14],
    goal: 12,
    messy: [[1.3, 2.2]],
    notes: { low: "hard to read", ok: "readable", high: "readable" },
  },
  {
    /* 44px is Apple's minimum tap target. */
    key: "target",
    label: "Button height in pixels",
    unit: "px",
    min: 12,
    max: 56,
    step: 1,
    ok: [44, 56],
    goal: 44,
    messy: [[14, 24]],
    notes: { low: "hard to tap", ok: "easy to tap", high: "easy to tap" },
  },
];

/* The first one a visitor meets. Fixed, so server and browser agree. */
export const FIRST_DRAFT: Draft = { align: 16, gap: 2, type: 1, contrast: 1.7, target: 18 };

/* What the card says; "new draft" moves to the next one. */
export const CARDS = [
  { eyebrow: "Expo Line", title: "Waterfront", detail: "Next train in 2 min", action: "Tap in" },
  { eyebrow: "Tonight", title: "Doors at 8", detail: "Two tickets left", action: "Grab one" },
  { eyebrow: "Court 3", title: "Need one more", detail: "Pickup game at 6", action: "I'm in" },
] as const;

/* Snap to the rule's step and range; rounding keeps 1.1 from being 1.1000000000000001. */
export function snap(rule: Rule, value: number) {
  const stepped = Math.round(value / rule.step) * rule.step;
  return Number(Math.min(rule.max, Math.max(rule.min, stepped)).toFixed(1));
}

export function passes(rule: Rule, draft: Draft) {
  const value = draft[rule.key];
  return value >= rule.ok[0] && value <= rule.ok[1];
}

export function note(rule: Rule, draft: Draft) {
  if (passes(rule, draft)) return rule.notes.ok;
  return draft[rule.key] < rule.ok[0] ? rule.notes.low : rule.notes.high;
}

/* 0 = passes, 1 = as wrong as this rule can get. */
function severity(rule: Rule, draft: Draft) {
  const value = draft[rule.key];
  const [low, high] = rule.ok;
  if (value < low) return (low - value) / (low - rule.min);
  if (value > high) return (value - high) / (rule.max - high);
  return 0;
}

export function score(draft: Draft) {
  return RULES.filter((rule) => passes(rule, draft)).length;
}

export function feelsIntuitive(draft: Draft) {
  return score(draft) === RULES.length;
}

/* One pass of the loop: fix the worst problem, leave the rest alone. */
export function iterate(draft: Draft): Draft {
  const worst = RULES.reduce((a, b) => (severity(b, draft) > severity(a, draft) ? b : a));
  return severity(worst, draft) === 0 ? draft : { ...draft, [worst.key]: worst.goal };
}

export function messyDraft(random: () => number = Math.random): Draft {
  const pick = (rule: Rule) => {
    const [low, high] = rule.messy[Math.floor(random() * rule.messy.length)];
    return snap(rule, low + random() * (high - low));
  };
  return Object.fromEntries(RULES.map((rule) => [rule.key, pick(rule)])) as Draft;
}

/*
  The grey that has exactly this contrast ratio against the card (the `tag`
  token, #d9d9d9), from the WCAG formula solved for the darker colour. This is
  the one place a grey is computed rather than taken from a token: the ratio
  the visitor sets is the colour.
*/
const CARD_LUMINANCE = ((0xd9 / 255 + 0.055) / 1.055) ** 2.4;

export function inkForContrast(ratio: number) {
  const luminance = Math.max(0, (CARD_LUMINANCE + 0.05) / ratio - 0.05);
  const channel = luminance <= 0.0031308 ? luminance * 12.92 : 1.055 * luminance ** (1 / 2.4) - 0.055;
  const value = Math.round(channel * 255);
  return `rgb(${value} ${value} ${value})`;
}
