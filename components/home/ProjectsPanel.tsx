"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* Where the panel was, kept on the browser's own history entry. */
const HISTORY_KEY = "projectsScroll";

/*
  The scrolling window the home projects sit in. From 1024px up (home.css) the
  landing page is exactly one screen, and only this panel moves:
  - pointer over the projects: they scroll, the intro and footer stay put;
  - at the last project: the next scroll carries on to the page, which brings
    the footer up. That hand-over is the browser's own (scroll chaining), so
    don't set overscroll-behavior here;
  - scrolling back up from the footer: the panel is held at its end until the
    footer is off the screen again, then the projects move;
  - pointer anywhere else: the whole page scrolls.
  On phones and very short windows it is an ordinary block.

  Its scrollbar is hidden, because it would sit right beside the page's own
  one. The thumb on the hairline takes its place.
*/
export default function ProjectsPanel({ children }: { children: ReactNode }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const thumb = thumbRef.current;
    if (!panel || !thumb) return;

    /* Browsers restore the page's scroll after "back", but not a panel's.
       Without this, returning from project 3 would land on project 1. */
    const saved = window.history.state?.[HISTORY_KEY];
    if (typeof saved === "number") panel.scrollTop = saved;

    const save = () => {
      if (window.history.state?.[HISTORY_KEY] === panel.scrollTop) return;
      window.history.replaceState({ ...window.history.state, [HISTORY_KEY]: panel.scrollTop }, "");
    };

    const place = () => {
      const { scrollTop, scrollHeight, clientHeight } = panel;
      thumb.style.height = `${(clientHeight / scrollHeight) * 100}%`;
      thumb.style.top = `${(scrollTop / scrollHeight) * 100}%`;
      thumb.style.opacity = scrollHeight > clientHeight + 1 ? "1" : "0";
    };

    /* Without the hold, scrolling up from the footer would rewind all the
       projects first and leave the footer on screen until project 1. */
    const hold = () => {
      // 4px of slack: the last project's fade-in makes the panel ~2px taller.
      const atEnd = panel.scrollTop >= panel.scrollHeight - panel.clientHeight - 4;
      panel.toggleAttribute("data-held", atEnd && window.scrollY > 1);
    };

    let idle = 0;
    const onScroll = () => {
      place();
      hold();
      window.clearTimeout(idle);
      idle = window.setTimeout(save, 150);
    };

    place();
    const resize = new ResizeObserver(place);
    resize.observe(panel);
    if (panel.firstElementChild) resize.observe(panel.firstElementChild);
    panel.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", hold, { passive: true });
    /* Capture: save before the click on a project leaves the page. */
    panel.addEventListener("click", save, { capture: true });
    return () => {
      window.clearTimeout(idle);
      resize.disconnect();
      panel.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", hold);
      panel.removeEventListener("click", save, { capture: true });
    };
  }, []);

  return (
    <div className="projects-window relative">
      {/* The rule under the nav is the panel's top edge: it stays while the
          projects slide beneath it. */}
      <span aria-hidden="true" className="home-rule pointer-events-none absolute top-0 right-0 left-0 z-10 h-px lg:left-[calc(-1*var(--rule-x))]" />
      <span
        ref={thumbRef}
        aria-hidden="true"
        className="projects-thumb pointer-events-none absolute left-0 z-10 w-[3px] -translate-x-[1px] bg-ink opacity-0"
      />
      {/* Focusable, so arrow keys and Page Down work once it is clicked or
          tabbed to. */}
      <div ref={panelRef} tabIndex={0} role="group" aria-label="Projects" className="projects-panel">
        {children}
      </div>
    </div>
  );
}
