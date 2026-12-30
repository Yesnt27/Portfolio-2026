import { CaseShell, Indent, LearningCard, MetaGrid, NextProject, TocSection } from "@/components/projects/case-parts";
import SiteHeader from "@/components/site/SiteHeader";
import AutoVideo from "@/components/ui/AutoVideo";
import type { Project } from "@/lib/projects";
import { solImages } from "@/lib/sol-images";

/*
  JourneyHacks 2027 — Figma frame 814:3638 (1512 x 11784).
  PLACEHOLDER: the case study isn't written yet. The frame leaves everything
  between the meta row and "Key Learnings" blank (y=1300–9360); here each of
  those sections is a short "coming soon_" slot, so the contents rail has
  somewhere to go. To write one, replace its <ComingSoon /> with real blocks
  (see FuorisaloneProject.tsx for the pattern). The two Key Learnings cards
  still carry the Fuorisalone text, as drawn in the frame.
*/

const img = "/images/journeyhacks";

const sections = [
  { id: "ideation", label: "Ideation" },
  { id: "research", label: "Research" },
  { id: "iteration", label: "Iteration" },
  { id: "solution", label: "The Solution" },
];
const toc = [...sections, { id: "learnings", label: "Key Learnings" }];

const type = "font-serif text-[24px] leading-[normal]";

function ComingSoon() {
  return (
    <p className="mt-[24px] font-pixel text-[16.5px] leading-[normal] text-muted">
      coming soon<span className="caret-blink">_</span>
    </p>
  );
}

export default function JourneyHacksProject({ project }: { project: Project }) {
  return (
    <>
      <SiteHeader active="projects" compact />
      <main id="main">
        {/* The recording fills the frame's 1514 x 760 box with no border, so
            this is not <CaseHero> (1512 x 965, white rules). */}
        <figure className="relative mx-auto aspect-[1514/760] w-full max-w-[1716px] overflow-hidden bg-black">
          <AutoVideo
            eager
            sources={[
              { src: `${img}/demo-video.av1.mp4`, type: 'video/mp4; codecs="av01.0.08M.08"' },
              { src: `${img}/demo-video.mp4`, type: "video/mp4" },
            ]}
            poster={`${img}/demo-video-poster.webp`}
            label="JourneyHacks 2027 website: scrolling from the landing page through the schedule, FAQ and apply sections"
            className="absolute inset-0 size-full object-cover"
          />
        </figure>

        <CaseShell toc={toc}>
          <Indent x={268} as="header" reveal={false} className="pt-[clamp(48px,5.03vw,76px)]">
            <div className="flex flex-wrap items-center gap-x-[clamp(24px,10.05vw,152px)] gap-y-6">
              <h1 className="rise-in font-serif text-[clamp(38px,3.3vw,50px)] leading-[normal] tracking-[-0.05em] text-ink md:w-[436px]">
                {project.title}
              </h1>
              {/* Wordmark and logo are black artwork; inverted on dark paper. */}
              <div className="rise-in flex items-center gap-[26px] [--rise-delay:120ms] dark:invert">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${img}/sfu-surge.svg`} alt="SFU Surge" width={169} height={24} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${img}/surge-logo.svg`} alt="" width={52.4728} height={52.4728} />
              </div>
            </div>

            {/* Columns at x=268, 802 and 1356; "Tools" runs 42px past the
                usual right padding, as in the frame. */}
            <div className="mt-[clamp(64px,10.1vw,153px)] max-w-[1195px] xl:-mr-[42px]">
              <MetaGrid
                template="510fr 530fr 107fr"
                columns={[
                  {
                    label: "Team",
                    value: (
                      <span className="block leading-[35px]">
                        2 design directors
                        <br />
                        A team of coordinators and
                        <br />
                        web development team
                      </span>
                    ),
                  },
                  { label: "Timeline", value: project.timeline },
                  {
                    label: "Tools",
                    value: (
                      <span className="block leading-[27px] whitespace-nowrap">
                        Figma
                        <br />
                        Svelte kit
                        <br />
                        Next.js
                      </span>
                    ),
                  },
                ]}
              />
            </div>
          </Indent>

          <div className="mt-[clamp(80px,9.3vw,140px)] flex flex-col gap-[clamp(88px,10.6vw,160px)]">
            {sections.map((section) => (
              <TocSection key={section.id} id={section.id} label={section.label}>
                <Indent x={319}>
                  <h2 className={`${type} text-copy`}>{section.label}</h2>
                  <ComingSoon />
                </Indent>
              </TocSection>
            ))}

            <TocSection id="learnings" label="Key Learnings">
              <Indent x={319}>
                <h2 className={`${type} text-ink`}>Key Learnings</h2>
                <div className="mt-[27px] grid max-w-[892px] gap-[50px] sm:grid-cols-2">
                  <LearningCard index={0} title="Take your time." glyphs={5}>
                    Styling and aesthetic are all aspects that take a good amount of time and research, and if you leave out
                    the people and interaction factors, you&rsquo;ll start to deviate from who you are designing for and for
                    what purpose.
                  </LearningCard>
                  <LearningCard index={1} title="Don’t be complacent." glyphs={6}>
                    Good design is a process that requires drawing inspiration and learning from previous works. As such, I
                    could not afford to be stagnant with my designs, but to always seek out and not assume that my design is
                    “the current best design” in my head.
                  </LearningCard>
                </div>
              </Indent>
            </TocSection>
          </div>

          <div className="h-[clamp(96px,10vw,150px)]" />
        </CaseShell>

        <NextProject
          href="/projects/sol"
          title="Figbuild 2026 (Sol)"
          x={131}
          rails={{ left: "5.16%", right: "93.92%", above: 380, below: 48 }}
          sources={[{ src: solImages.preview, type: "video/mp4" }]}
          poster={solImages.previewPoster}
        />
        <div aria-hidden="true" className="h-[48px]" />
      </main>
    </>
  );
}
