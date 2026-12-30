import Link from "next/link";
import IndexMenu from "@/components/home/IndexMenu";
import WorkList from "@/components/home/WorkList";
import LocalClock from "@/components/site/LocalClock";
import SuitNav from "@/components/site/SuitNav";
import ThemeToggle from "@/components/site/ThemeToggle";
import { fx } from "@/lib/frame";
import "@/components/home/home.css";

/*
  Home — Figma frame 837:937 (1512 x 3319).
  Two columns split by a hairline at x=661. Left: who Kenny is. Right: the
  projects, in a panel that scrolls on its own while the rest of the screen
  stays put (ProjectsPanel.tsx; the layout is in home.css). Past 1512px the
  columns spread to the window's edges instead of centring.

  The frame starts the first project at y=264. Here its rule sits at y=118,
  just under the nav, so the first project is complete on a laptop's first
  screen instead of being cut at the fold.

  Below lg the columns stack: intro, then projects.
*/
export default function HomePage() {
  return (
    <main id="main" className="relative overflow-x-clip">
      <div className="home-shell relative">
        <span
          aria-hidden="true"
          className="home-rail pointer-events-none absolute -top-[68px] bottom-0 left-(--intro-col) w-px max-lg:hidden"
        />

        <div>
          <div
            className="px-5 pt-[28px] pb-[56px] lg:pt-[45px] lg:pr-0 lg:pb-[32px] lg:pl-(--intro-x)"
            style={{ ["--intro-x" as string]: fx(78) }}
          >
            <header className="rise-in flex flex-col items-start gap-[17px] lg:flex-row lg:gap-0">
              <Link
                href="/"
                className="shrink-0 font-pixel text-[clamp(18px,5.6vw,24px)] leading-[normal] tracking-[-0.07em] text-copy transition-colors hover:text-ink lg:mt-[5px] lg:w-[min(15.15vw,229px)] lg:text-[clamp(18px,1.587vw,24px)]"
              >
                Kenny Nguyen
              </Link>
              <Link href="/about" className="group flex items-start gap-[17px]">
                <span aria-hidden="true" className="caret-blink block h-[42px] w-[17px] shrink-0 bg-copy" />
                <span className="max-w-[13.2em] font-pixel text-[16.5px] leading-[normal] text-copy transition-colors group-hover:text-ink lg:text-[clamp(13px,1.0913vw,16.5px)]">
                  Visual design &amp; Product Designer
                </span>
              </Link>
            </header>

            <IndexMenu className="rise-in mt-[36px] [--rise-delay:80ms] lg:mt-[41px]" />
            <LocalClock variant="inline" className="rise-in mt-[18px] [--rise-delay:160ms]" />

            {/* 10.87em = the frame's 326px at 30px type; em keeps the same
                three lines as the title shrinks with the window. */}
            <h1 className="rise-in mt-[16px] max-w-[10.87em] font-display text-[30px] font-bold leading-[1.367] text-ink [--rise-delay:240ms] lg:text-[clamp(22px,1.984vw,30px)]">
              Designing interactions with emphasis on creative storytelling
            </h1>
            <div className="rise-in mt-[26px] max-w-[229px] font-display text-[16.5px] font-medium leading-[20px] text-copy [--rise-delay:340ms]">
              <p>
                Kenny is a designer who uses stunning visuals and intuitive interactions to create thoughtful products.
              </p>
              <p>Building things through disciplinary visual mediums in tandem with code.</p>
            </div>
          </div>
        </div>

        <div className="home-projects min-w-0">
          {/* Theme switch beside the suit icons. On phones the pair moves to
              the top right, beside the name, with the switch underneath. */}
          <div className="rise-in z-20 flex items-center justify-end gap-[clamp(16px,3.57vw,54px)] [--rise-delay:80ms] max-lg:absolute max-lg:top-[14px] max-lg:right-5 max-sm:flex-col-reverse max-sm:items-end max-sm:gap-[12px] lg:relative lg:h-[118px] lg:shrink-0 lg:pt-[25px] lg:pr-[clamp(20px,4.56vw,69px)]">
            <ThemeToggle />
            <SuitNav variant="icons" />
          </div>
          <WorkList />
        </div>
      </div>
    </main>
  );
}
