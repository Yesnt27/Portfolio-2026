import type { Metadata } from "next";
import MusicPlayer from "@/components/about/MusicPlayer";
import SiteHeader from "@/components/site/SiteHeader";
import CaptionRule from "@/components/ui/CaptionRule";
import Reveal from "@/components/ui/Reveal";
import { aboutImages } from "@/lib/about-images";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kenny Nguyen is a visual and product designer in Vancouver, BC, studying Interactive Arts and Technology at Simon Fraser University.",
};

/*
  About — Figma frame 493:5454 (1512 x 3432).
  Copy column starts at x=203 ("Hey!" hangs 36px left of it); the player sits
  at x=922; the photo box spans x=164–1348.
*/
const COPY = "px-5 md:pl-[clamp(20px,13.43vw,203px)] md:pr-[clamp(20px,12.17vw,184px)]";
const BOX = "px-4 md:px-[clamp(16px,10.85vw,164px)]";

/*
  Collage — Figma card 510:6984 (1184 x 830). Each photo keeps its Figma box in
  card pixels (x, y, w, h); from md up they're placed by percentage inside a
  1184:830 box, so the free-form layout scales without reflowing. Below md they
  stack in a 2-column grid (talls paired, wides full width) via `mobile`.
  `crop` is the Figma image-fill crop relative to the box; none = object-cover.
*/
const CARD = { w: 1184, h: 830 };

type CollagePhoto = {
  src: string;
  alt: string;
  box: { x: number; y: number; w: number; h: number };
  crop?: { width: string; height: string; left: string; top: string };
  framed: boolean;
  mobile: string;
};

const collage: CollagePhoto[] = [
  {
    src: aboutImages.portrait,
    alt: "Portrait of Kenny in a dark suit and patterned tie",
    box: { x: 23, y: 26, w: 355, h: 500 },
    framed: false,
    mobile: "col-span-2 order-1",
  },
  {
    src: aboutImages.vista,
    alt: "Kenny with arms raised on a mountain lookout above the ocean and islands",
    box: { x: 407, y: 19, w: 500, h: 338 },
    crop: { width: "149.6%", height: "295.02%", left: "-25.8%", top: "-117.37%" },
    framed: true,
    mobile: "col-span-2 order-4",
  },
  {
    src: aboutImages.sunset,
    alt: "Silhouetted treetops under a sunset sky fading from orange to deep blue",
    box: { x: 936, y: 19, w: 225, h: 338 },
    framed: true,
    mobile: "order-2",
  },
  {
    src: aboutImages.trainWindows,
    alt: "Looking out two train windows at a pastel sunset",
    box: { x: 23, y: 553, w: 355, h: 249 },
    crop: { width: "105.17%", height: "100.07%", left: "0%", top: "-0.04%" },
    framed: true,
    mobile: "col-span-2 order-5",
  },
  {
    src: aboutImages.room,
    alt: "A laptop open on a desk in a small room lit warm orange",
    box: { x: 407, y: 381, w: 234, h: 421 },
    crop: { width: "120%", height: "100%", left: "0%", top: "0%" },
    framed: true,
    mobile: "order-3",
  },
  {
    src: aboutImages.summit,
    alt: "Three friends on a rocky summit looking out over mountains and water",
    box: { x: 666, y: 381, w: 495, h: 416 },
    crop: { width: "112.13%", height: "100.06%", left: "-2.22%", top: "-0.03%" },
    framed: true,
    mobile: "col-span-2 order-6",
  },
];

const pct = (value: number, of: number) => `${((value / of) * 100).toFixed(3)}%`;

export default function AboutPage() {
  return (
    <>
      <SiteHeader active="about" />

      <main id="main" className="mx-auto max-w-frame">
        <section aria-labelledby="about-heading" className={`${COPY} pt-[clamp(56px,6.9vw,105px)]`}>
          <h1
            id="about-heading"
            className="font-serif text-[clamp(30px,2.65vw,40px)] leading-none tracking-[-0.05em] text-ink"
          >
            <span className="rise-in block -ml-[clamp(0px,2.4vw,36px)]">Hey!</span>
            <span className="rise-in mt-[27px] block [--rise-delay:120ms]">Thanks for stopping by!</span>
          </h1>

          <div className="mt-[60px] flex flex-col gap-16 xl:flex-row xl:items-start xl:justify-between xl:gap-10">
            <div className="min-w-0 max-w-[552px] flex-1">
              <div className="rise-in font-mono text-[16.5px] leading-[normal] text-copy [--rise-delay:200ms]">
                <p>I&rsquo;m a visual &amp; product designer based in Vancouver, BC.</p>
                <p className="mt-[42px]">
                  I am interested in bridging the gap between interactive design as a form of beauty. I
                  believe that good design is accompanied with fundamental understandings of how form is
                  implemented without negating function, and I&rsquo;m constantly learning to find the
                  balance.
                </p>
                <p className="mt-[21px]">
                  I care about the threshold of design where something starts <b className="font-bold">feeling</b>{" "}
                  right, and so I iterate, and build in code.
                </p>
                <p className="mt-[21px]">
                  I am currently pursuing a Bachelors of Science in interactive Arts and Technology at Simon
                  Fraser University, with a computing science minor.
                </p>
                <p className="mt-[21px]">
                  Outside of design, you can find me playing pickup basketball, struggling with non-natural
                  chords on guitar, or ARAM...
                </p>
              </div>

              <Reveal className="mt-[52px] font-serif text-[24px] font-medium leading-[normal] text-ink">
                <p>More importantly,</p>
                <p className="ml-[clamp(64px,16.5vw,249px)] mt-[22px] max-w-[184px]">I care about the little things,</p>
              </Reveal>

              <Reveal delay={150} className="ml-[clamp(120px,24.5vw,370px)] -mt-[8px] w-[min(267px,60%)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={aboutImages.signature}
                  alt="Kenny's signature"
                  width={267}
                  height={128}
                  loading="lazy"
                  className="h-auto w-full dark:invert"
                />
              </Reveal>
            </div>

            <MusicPlayer className="rise-in mx-auto shrink-0 [--rise-delay:280ms] xl:mx-0 xl:-mt-[10px]" />
          </div>
        </section>

        <section aria-label="A collage of photos about me" className="mt-[clamp(28px,2.2vw,33px)]">
          <CaptionRule>A collage of photos about me</CaptionRule>

          <div className={`${BOX} mt-[clamp(48px,5.9vw,89px)]`}>
            <div className="grid grid-cols-2 items-start gap-3 border border-line bg-card p-3 md:relative md:block md:aspect-[1184/830] md:p-0">
              {collage.map((photo, i) => (
                <Reveal
                  key={photo.src}
                  delay={i * 80}
                  className={`relative overflow-hidden bg-mat ${photo.framed ? "border border-ink" : ""} ${photo.mobile} md:absolute md:order-none md:left-(--x) md:top-(--y) md:w-(--w)`}
                  style={
                    {
                      "--x": pct(photo.box.x, CARD.w),
                      "--y": pct(photo.box.y, CARD.h),
                      "--w": pct(photo.box.w, CARD.w),
                      aspectRatio: `${photo.box.w} / ${photo.box.h}`,
                    } as React.CSSProperties
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className={`absolute max-w-none transition-transform duration-[1.2s] ease-snap hover:scale-[1.03] ${photo.crop ? "" : "inset-0 size-full object-cover"}`}
                    style={photo.crop}
                  />
                </Reveal>
              ))}
            </div>

            <p className="mt-[23px] font-pixel text-[clamp(17px,1.6vw,24px)] leading-[normal] text-copy">
              Winter 2026 ~ Made w/ Figma and Next.js
            </p>
          </div>
        </section>

        <div aria-hidden="true" className="h-[clamp(56px,6vw,90px)]" />
      </main>
    </>
  );
}
