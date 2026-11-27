import { useLayoutEffect } from "react";
import type { RefObject } from "react";

type RevealKind = "heading" | "body" | "card" | "image" | "progress";
type Reveal = { element: HTMLElement; kind: RevealKind; delay: number; animation: Animation; trigger: HTMLElement; started: boolean };
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

/** One entrance controller. No section-level opacity, hidden CSS, or post-paint reset. */
export function useHomepageMotion(rootRef: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !window.IntersectionObserver || !Element.prototype.animate) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reveals = new Map<HTMLElement, Reveal>();
    const triggers = new Map<HTMLElement, Set<Reveal>>();
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const canTranslate = CSS.supports("translate", "0 24px");
    let disposed = false;

    const finish = (reveal: Reveal) => {
      reveal.started = true;
      reveal.animation.cancel(); // Release to the original CSS, including responsive styles.
      reveal.element.dataset.motionState = "complete";
    };
    const handleEntries: IntersectionObserverCallback = entries => {
      for (const entry of entries) {
        const group = triggers.get(entry.target as HTMLElement);
        if (!group) continue;
        for (const reveal of group) {
          if (reveal.started) continue;
          if (!entry.isIntersecting && entry.boundingClientRect.bottom < 0) { finish(reveal); continue; }
          if (!entry.isIntersecting) continue;
          reveal.started = true;
          if (preference.matches) { finish(reveal); continue; }
          reveal.element.dataset.motionState = "running";
          reveal.animation.play();
        }
        if ([...group].every(reveal => reveal.started)) { observer.unobserve(entry.target); edgeObserver.unobserve(entry.target); }
      }
    };
    // IO percentages resolve against viewport width; use pixels for a true 88vh trigger.
    const createObserver = () => new IntersectionObserver(handleEntries, {
      threshold: 0, rootMargin: `0px 0px -${Math.round(window.innerHeight * 0.12)}px 0px`,
    });
    let observer: IntersectionObserver;
    let edgeObserver: IntersectionObserver;
    try {
      observer = createObserver();
      // Footer content can never cross 88vh when the page has reached its scroll limit.
      edgeObserver = new IntersectionObserver(handleEntries, { threshold: 0 });
    } catch { return; }
    const observeTrigger = (trigger: HTMLElement) => {
      (trigger.closest(".redesign-footer") ? edgeObserver : observer).observe(trigger);
    };
    let resizeFrame = 0;
    const updateViewport = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        if (disposed || preference.matches) return;
        observer.disconnect();
        observer = createObserver();
        for (const [trigger, group] of triggers) if ([...group].some(reveal => !reveal.started)) observeTrigger(trigger);
      });
    };

    const prepare = (element: HTMLElement | null, kind: RevealKind, delay = 0) => {
      if (!element || reveals.has(element)) return;
      // Reduced motion never gets hidden preparation, even for newly mounted cards.
      if (preference.matches) return;
      if (mobile) delay = Math.min(Math.round(delay * .65), 160);
      const opacity = getComputedStyle(element).opacity;
      const keyframes: Keyframe[] = kind === "progress"
          ? [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }]
          : [
            { opacity: 0, ...(canTranslate && kind !== "image" ? { translate: `0 ${mobile ? 14 : kind === "heading" ? 24 : kind === "card" ? 20 : 18}px` } : {}) },
            { opacity, ...(canTranslate && kind !== "image" ? { translate: "0 0" } : {}) },
          ];
      const duration = mobile && kind !== "progress" ? (kind === "heading" ? 620 : 540) : kind === "heading" ? 800 : kind === "progress" ? 950 : kind === "image" ? 800 : 680;
      const animation = element.animate(keyframes, { duration, delay, easing: EASING, fill: "both" });
      // Layout effect + paused first frame prevents final-state flashes before the trigger.
      animation.pause();
      animation.currentTime = 0;
      // A zero-scale progress fill observes its row, rather than its own geometry.
      const trigger = kind === "progress" ? element.closest<HTMLElement>(".skill-row")! : element;
      const reveal: Reveal = { element, kind, delay, animation, trigger, started: false };
      reveals.set(element, reveal);
      element.dataset.motionState = "prepared";
      element.dataset.motionKind = kind;
      animation.onfinish = () => finish(reveal);
      const group = triggers.get(trigger) ?? new Set<Reveal>();
      group.add(reveal);
      triggers.set(trigger, group);
      observeTrigger(trigger);
    };

    const group = (owner: Element, selectors: string[]) => selectors.forEach((selector, index) => {
      owner.querySelectorAll<HTMLElement>(selector).forEach((element, itemIndex) => {
        prepare(element, element.matches("h2,h3") ? "heading" : "body", Math.min(index * 100 + itemIndex * 85, 240));
      });
    });
    const cards = (selector: string) => root.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
      if (reveals.has(element)) return;
      const parent = element.closest(".experience-grid,.service-grid,.process-grid,.project-carousel-page");
      const columns = parent && getComputedStyle(parent).display === "grid"
        ? Math.max(1, getComputedStyle(parent).gridTemplateColumns.split(" ").length)
        : 3;
      prepare(element, "card", (index % columns) * 100);
    });
    const register = () => {
      if (disposed) return;
      try {
        const hero = root.querySelector(".redesign-hero-copy");
        if (hero) {
          prepare(hero.querySelector(".eyebrow"), "body", 0);

          prepare(hero.querySelector(".redesign-hero-description"), "body", 580);
          hero.querySelectorAll<HTMLElement>(".redesign-hero-actions > a").forEach((button, index) => prepare(button, "body", 720 + index * 90));
          hero.querySelectorAll<HTMLElement>(".redesign-metrics > div").forEach((metric, index) => prepare(metric, "body", 850 + index * 85));
        }
        prepare(root.querySelector(".redesign-hero-image"), "image", 100);
        root.querySelectorAll(".section-title").forEach(owner => group(owner, [":scope > .eyebrow", ":scope > h2", ":scope > p:not(.eyebrow)"]));
        root.querySelectorAll(".about-copy").forEach(owner => group(owner, [":scope > .eyebrow", ":scope > h2", ":scope > p:not(.eyebrow)"]));
        root.querySelectorAll(".skills-heading").forEach(owner => group(owner, [".mini-label", "h3", ":scope > span"]));
        root.querySelectorAll<HTMLElement>(".skill-row").forEach((row, index) => {
          prepare(row, "body", Math.min(index * 70, 240));
          prepare(row.querySelector(".skill-track > span"), "progress", 120 + Math.min(index * 70, 240));
        });
        root.querySelectorAll(".contact-copy").forEach(owner => group(owner, [":scope > .eyebrow", ":scope > h2", ":scope > p:not(.eyebrow)"]));
        root.querySelectorAll(".form-heading").forEach(owner => group(owner, [".mini-label", "h3"]));
        root.querySelectorAll(".contact-form").forEach(owner => group(owner, [":scope > .field-group", ":scope > button", ":scope > .form-note"]));
        root.querySelectorAll(".redesign-footer-inner").forEach(owner => group(owner, [":scope > a", ":scope > p", ":scope > div > a"]));
        root.querySelectorAll(".redesign-trust-heading").forEach(owner => group(owner, [":scope > p", ":scope > span"]));
        [".strength-item", ".contact-method", ".contact-socials > a"].forEach(selector => {
          root.querySelectorAll<HTMLElement>(selector).forEach((element, index) => prepare(element, "body", (index % 3) * 90));
        });
        root.querySelectorAll<HTMLElement>(".experience-load-more > button").forEach(button => prepare(button, "body", 120));
        cards(".project-card"); cards(".experience-card"); cards(".service-card"); cards(".process-card");
      } catch {
        // Every effect releases to visible CSS if initialization fails partway through.
        observer.disconnect(); edgeObserver.disconnect();
        reveals.forEach(finish);
        disposed = true;
      }
    };
    register();
    const mutations = new MutationObserver(records => {
      // Text-only counters and typing never require another scan of card geometry.
      const changedElements = records.some(record => [...record.addedNodes, ...record.removedNodes].some(node => node.nodeType === Node.ELEMENT_NODE));
      if (!changedElements) return;
      for (const [element, reveal] of reveals) {
        if (!root.contains(element)) {
          reveal.animation.cancel(); reveals.delete(element);
          const group = triggers.get(reveal.trigger);
          group?.delete(reveal);
          if (!group?.size) { observer.unobserve(reveal.trigger); edgeObserver.unobserve(reveal.trigger); triggers.delete(reveal.trigger); }
        }
      }
      register();
    });
    mutations.observe(root, { childList: true, subtree: true });
    const stopMotion = () => { if (preference.matches) { observer.disconnect(); edgeObserver.disconnect(); reveals.forEach(finish); } };
    // Keyboard users never wait for an opacity entrance before using a focused control.
    const revealFocused = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      for (const [element, reveal] of reveals) if (element.contains(target)) finish(reveal);
    };
    window.addEventListener("resize", updateViewport, { passive: true });
    preference.addEventListener("change", stopMotion);
    root.addEventListener("focusin", revealFocused);
    return () => {
      disposed = true;
      cancelAnimationFrame(resizeFrame);
      window.removeEventListener("resize", updateViewport);
      observer.disconnect(); edgeObserver.disconnect(); mutations.disconnect();
      reveals.forEach(reveal => reveal.animation.cancel());
      preference.removeEventListener("change", stopMotion);
      root.removeEventListener("focusin", revealFocused);
    };
  }, [rootRef]);
}
