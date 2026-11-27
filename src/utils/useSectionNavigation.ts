import { useEffect, useState } from "react";
import type { RefObject } from "react";
import type { NavigationItemId } from "../data/navigation";

/** Passive, frame-coalesced scroll state for the fixed homepage navbar. */
export function useSectionNavigation(headerRef: RefObject<HTMLElement | null>, enabled: boolean) {
  const [activeSection, setActiveSection] = useState<NavigationItemId>("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(previous => previous ? y > 40 : y >= 56);
      const headerHeight = headerRef.current?.querySelector(".nav-shell")?.getBoundingClientRect().height ?? 80;
      const atBottom = y + window.innerHeight >= document.documentElement.scrollHeight - 3;
      if (y <= 8) { setActiveSection("home"); return; }
      if (atBottom) { setActiveSection("contact"); return; }
      const coverage = sections.map(section => {
        const rect = section.getBoundingClientRect();
        return { id: section.id as NavigationItemId, visible: Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, headerHeight)) };
      });
      const best = coverage.reduce((winner, section) => section.visible > winner.visible ? section : winner, { id: "home" as NavigationItemId, visible: 0 });
      setActiveSection(previous => {
        const current = coverage.find(section => section.id === previous)?.visible ?? 0;
        // A small coverage lead prevents adjacent sections trading the indicator repeatedly.
        const lead = Math.min(48, (window.innerHeight - headerHeight) * 0.06);
        return best.visible > 0 && (current === 0 || best.visible > current + lead) ? best.id : previous;
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = window.ResizeObserver ? new ResizeObserver(schedule) : null;
    const main = document.querySelector("main");
    if (main) observer?.observe(main);
    if (headerRef.current) observer?.observe(headerRef.current);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [enabled, headerRef]);

  return { activeSection, scrolled };
}
