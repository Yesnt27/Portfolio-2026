import Link from "next/link";
import type { CSSProperties } from "react";
import ProjectsPanel from "@/components/home/ProjectsPanel";
import AutoVideo from "@/components/ui/AutoVideo";
import Reveal from "@/components/ui/Reveal";
import { fx } from "@/lib/frame";
import { workItems, type WorkItem, type WorkMedia } from "@/lib/work";
import "./home.css";

/*
  Home projects (Figma frame 837:937): the right-hand column. Offsets below
  are measured from the column's left edge, the vertical hairline at x=661:
  media and copy start 42px in (x=703) and stop 30px short of the frame
  (x=1482); the [n] index sits 73px to its left (x=588), and the rules between
  projects start 98px to its left (x=563).

  The frame draws JourneyHacks 7px to the left and 14px wider than the other
  two; here all three share one column.
*/

function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex h-[43px] min-w-[168px] items-center border border-night bg-tag px-[10px] font-pixel text-[16.5px] leading-[normal] text-night">
      {children}
    </span>
  );
}

function Preview({ media }: { media: WorkMedia }) {
  return (
    <AutoVideo
      sources={media.sources}
      poster={media.poster}
      label={media.label}
      className="absolute inset-0 size-full object-cover object-top"
    />
  );
}

/*
  `work-media` is the fixed-size box that holds the media's place in the row;
  `work-media-fill` is what you see, and what grows on hover (home.css).
*/
function RowMedia({ media }: { media: WorkMedia }) {
  return (
    <div className="work-media relative w-full" style={{ aspectRatio: media.ratio }}>
      {media.mat === "sky" ? (
        <div className="work-media-fill work-mat-sky absolute inset-0 overflow-hidden rounded-[12px]">
          {/* 701 x 352 window, 86px down the 793 x 438 card. Pinned to the
              card's bottom, so no strip opens under it as the card grows. */}
          <div className="absolute inset-x-[5.8%] top-[19.63%] bottom-0 overflow-hidden rounded-t-[12px]">
            <Preview media={media} />
          </div>
        </div>
      ) : (
        <div className="work-media-fill absolute inset-0 overflow-hidden rounded-[12px] bg-black">
          <Preview media={media} />
        </div>
      )}
    </div>
  );
}

function RowText({ item }: { item: WorkItem }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-5 lg:flex-nowrap">
      <div className="min-w-0">
        <p className="font-pixel text-[clamp(16.5px,1.19vw,18px)] leading-[normal] text-copy">{item.meta}</p>
        <h3 className="mt-[8px] font-pixel text-[clamp(26px,1.984vw,30px)] leading-[normal] text-ink">
          {item.title.map((line, index) => (
            <span key={line} className="block">
              {line}
              {index === item.title.length - 1 && (
                <span
                  aria-hidden="true"
                  className="ml-[0.3em] inline-block -translate-x-2 opacity-0 transition-[opacity,translate] duration-300 ease-snap group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                >
                  →
                </span>
              )}
            </span>
          ))}
        </h3>
        {item.description && (
          <p
            className="mt-[14px] font-mono text-[clamp(16px,1.19vw,18px)] leading-[normal] text-ink"
            style={{ maxWidth: item.measure }}
          >
            {item.description}
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-[13px] sm:flex-col lg:shrink-0">
        {item.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </div>
  );
}

const column = {
  ["--media-x" as string]: fx(42),
  ["--index-x" as string]: fx(73),
  ["--rule-x" as string]: fx(98),
} as CSSProperties;

export default function WorkList() {
  return (
    <section aria-labelledby="work-heading" className="projects-section" style={column}>
      <h2 id="work-heading" className="sr-only">
        Work
      </h2>

      <ProjectsPanel>
        {/* The #work link lands here, inside the panel, so it also winds the
            panel back to the first project. */}
        <ul id="work" className="scroll-mt-6 lg:scroll-mt-[118px]">
          {workItems.map((item, index) => (
            <li key={item.id} className="relative">
              {/* The first rule is the panel's own top edge (ProjectsPanel). */}
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="home-rule pointer-events-none absolute top-0 right-0 left-0 h-px lg:left-[calc(-1*var(--rule-x))]"
                />
              )}
              <Link
                href={item.href}
                aria-label={`${item.title.join(" ")}: ${item.description ?? "case study"}`}
                className="group block px-5 pt-[24px] pb-[40px] [--media-grow:10px] lg:pt-[37px] lg:pr-[30px] lg:pb-[34px] lg:pl-(--media-x)"
              >
                <Reveal
                  as="p"
                  className="mb-[14px] font-pixel text-[16.5px] leading-[normal] tracking-[-0.07em] text-copy lg:absolute lg:top-[37px] lg:left-[calc(-1*var(--index-x))] lg:mb-0"
                >
                  [{index + 1}]
                </Reveal>
                <Reveal>
                  <RowMedia media={item.media} />
                </Reveal>
                <Reveal className="mt-[20px]" delay={120}>
                  <RowText item={item} />
                </Reveal>
              </Link>
            </li>
          ))}
        </ul>
      </ProjectsPanel>
    </section>
  );
}
