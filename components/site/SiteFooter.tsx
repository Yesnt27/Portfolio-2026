import FooterLab from "@/components/site/FooterLab";
import LocalClock from "@/components/site/LocalClock";
import SkyTrainDrawing from "@/components/site/SkyTrainDrawing";
import SkyTrainScene from "@/components/site/SkyTrainScene";
import { activities, contactEmail, socialLinks } from "@/lib/site";

/*
  Site footer, shared by every page (Figma 837:937, y=2548–3319).
  Left column at x=78: socials in a row, the pseudo-code 64px further in, then
  the clock and "Say Hi!" at the bottom. The playable draft beside the code
  (FooterLab.tsx) isn't in the frame; it fills the gap the frame leaves
  between the code and the drawing, so nothing else moves. Right column (x=897–1421): the
  SkyTrain drawing with the activity list under it. The fr ratios reproduce
  those columns at 1512 and scale them below it.
*/
export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-night text-white" aria-labelledby="footer-heading">
      <div className="footer-frame mx-auto grid max-w-frame gap-y-14 pt-[clamp(48px,4.5vw,68px)] pb-[52px] pl-[clamp(20px,5.16vw,78px)] pr-[clamp(20px,6.02vw,91px)] lg:grid-cols-[minmax(0,819fr)_minmax(0,524fr)]">
        <div className="contents lg:flex lg:min-h-[651px] lg:flex-col">
          <nav aria-label="Social links">
            <ul className="flex flex-wrap gap-x-[clamp(20px,1.98vw,30px)] gap-y-[13px] font-pixel text-[16.5px] leading-[normal]">
              {socialLinks.map((link) => {
                const external = !link.href.startsWith("mailto:");
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="decoration-1 underline-offset-[6px] transition-colors hover:text-amber-soft hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* The code, and the draft it iterates on. */}
          <FooterLab className="lg:mt-[80px]" />

          {/* On phones this drops below the drawing (order), last on the page. */}
          <div className="max-lg:order-last lg:mt-auto">
            <LocalClock variant="footer" />
            <div className="mt-[26px] flex flex-wrap items-baseline gap-x-[clamp(24px,5.16vw,78px)] gap-y-3">
              <h2 id="footer-heading" className="font-pixel text-[50px] leading-[normal]">
                <a href={`mailto:${contactEmail}`} className="transition-colors hover:text-amber-soft">
                  Say Hi!
                </a>
              </h2>
              <p className="font-serif text-[16.5px] leading-[normal]">© 2026 Kenny Nguyen</p>
            </div>
          </div>
        </div>

        <div className="max-w-[547px] lg:max-w-none lg:pt-[65px]">
          <SkyTrainScene>
            <SkyTrainDrawing />
          </SkyTrainScene>
          <ul
            aria-label="Things Kenny does"
            className="mt-[22px] flex flex-col gap-[17px] pr-[21px] text-right font-pixel text-[clamp(16.5px,1.323vw,20px)] leading-[normal]"
          >
            {activities.map((activity) => (
              <li key={activity.label}>
                {/* Opacity on the span, not the <li>: ScrollReveal skips
                    anything already see-through, and these should fade in
                    with the rest of the footer. */}
                <span style={{ opacity: activity.level }}>{activity.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
