import type { VideoSource } from "@/components/ui/AutoVideo";

/* Projects on the home page (Figma frame 837:937). */
export type WorkMedia = {
  sources: VideoSource[];
  poster: string;
  label: string;
  /* Figma width / height of the media box. */
  ratio: string;
  /* "sky": the clip sits in a window on a gradient instead of filling the box. */
  mat?: "sky";
};

export type WorkItem = {
  id: string;
  title: string[];
  meta: string;
  tags: string[];
  description?: string;
  /* Where the description wraps, in characters (it is set in a mono face). */
  measure?: string;
  href: string;
  media: WorkMedia;
};

export const workItems: WorkItem[] = [
  {
    id: "sol",
    title: ["Figbuild"],
    meta: "Competition-Spring 2026",
    tags: ["Product Design"],
    description: "A metacognitive tracking app for everyday users",
    measure: "25ch",
    href: "/projects/sol",
    media: {
      sources: [{ src: "/images/sol/sol-preview.mp4", type: "video/mp4" }],
      poster: "/images/sol/sol-preview-poster.webp",
      label: "Sol demo: soft colour fields shifting like a mind's moods",
      ratio: "779 / 469",
    },
  },
  {
    id: "fuorisalone",
    title: ["Fuorisalone", "Design district"],
    meta: "Concept-Spring 2026",
    tags: ["Conceptual", "Product design"],
    description: "Experimental website for Fuorisalone visitors 2024",
    measure: "43ch",
    href: "/projects/fuorisalone",
    media: {
      sources: [
        { src: "/images/fuorisalone/fuorisalone-preview.av1.mp4", type: 'video/mp4; codecs="av01.0.08M.08"' },
        { src: "/images/fuorisalone/fuorisalone-preview.mp4", type: "video/mp4" },
      ],
      poster: "/images/fuorisalone/fuorisalone-preview-poster.webp",
      label: "Fuorisalone microsite intro: the Milano Design Week logo resolving over a courtyard",
      ratio: "779 / 438",
    },
  },
  {
    id: "journeyhacks",
    title: ["Journeyhacks 2027"],
    meta: "Web design - Winter 2026",
    tags: ["Web Dev"],
    href: "/projects/journeyhacks",
    media: {
      /* Cut from the Figma frame's own video export (860 x 432), so it is only
         sharp enough for this card, not for the case-study hero. */
      sources: [
        { src: "/images/journeyhacks/landing-card.av1.mp4", type: 'video/mp4; codecs="av01.0.04M.08"' },
        { src: "/images/journeyhacks/landing-card.mp4", type: "video/mp4" },
      ],
      poster: "/images/journeyhacks/landing-card.webp",
      label: "JourneyHacks 2027 website: the landing page, then a scroll down to “What is Journey Hacks?”",
      ratio: "793 / 438",
      mat: "sky",
    },
  },
];
