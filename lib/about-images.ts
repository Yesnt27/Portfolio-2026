/*
  About page imagery. All photos have their EXIF/GPS metadata stripped, since
  anything in public/ is downloadable as-is. Run new phone photos through the
  same step before adding them here.
*/
export const aboutImages = {
  /* Suit portrait (Figma "image 437", 776x1094 original). */
  portrait: "/images/about/portrait-suit.webp",
  /* Collage, Figma frame 493:5454 (Winter 2026 update). */
  vista: "/images/about/vista.jpg",
  sunset: "/images/about/sunset.jpg",
  trainWindows: "/images/about/train-windows.webp",
  room: "/images/about/room.jpg",
  summit: "/images/about/summit.jpg",
  signature: "/images/about/signature.webp",
  /* Previous collage photos, kept for reference (not rendered). */
  beach: "/images/about/beach.jpg",
  headshot: "/images/about/headshot.jpg",
  fireworks: "/images/about/fireworks.jpg",
  food: "/images/about/food.jpg",
} as const;
