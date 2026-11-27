import { useLayoutEffect, useRef, useState } from "react";
import { companies } from "../data/companies";
import { useI18n } from "../i18n/useI18n";

export default function TrustedBrands() {
  const { dictionary } = useI18n();
  const viewportRef = useRef<HTMLDivElement>(null);
  const [cycles, setCycles] = useState(1);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const update = () => {
      const group = viewport.querySelector<HTMLElement>(".trusted-brands-logo-group");
      const item = group?.querySelector<HTMLElement>(".trusted-brand-item");
      if (!group || !item) return;
      const gap = parseFloat(getComputedStyle(group).columnGap) || 0;
      const cycleWidth = companies.length * (item.getBoundingClientRect().width + gap);
      if (cycleWidth > 0) setCycles(Math.max(1, Math.ceil(viewport.clientWidth / cycleWidth)));
    };
    update();
    if (window.ResizeObserver) {
      const observer = new ResizeObserver(update);
      observer.observe(viewport);
      return () => observer.disconnect();
    }
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const renderLogoTrack = (duplicate = false) => (
    <ul
      className="trusted-brands-logo-group"
      aria-label={duplicate ? undefined : dictionary.trustedBrands.logoListLabel}
      aria-hidden={duplicate || undefined}
    >
      {Array.from({ length: cycles }, (_, cycle) => companies.map((company) => {
        const logoSlug = company.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        const hidden = duplicate || cycle > 0;
        return (
          <li key={`${cycle}-${company.name}`} className={`trusted-brand-item trusted-brand-item-${logoSlug}`} aria-hidden={hidden || undefined}>
            <img
              className={`trusted-brand-logo trusted-brand-logo-${logoSlug}`}
              src={company.logo}
              alt={hidden ? "" : company.alt}
              width="180"
              height="56"
              loading="lazy"
              decoding="async"
            />
          </li>
        );
      }))}
    </ul>
  );

  return (
    <section className="trusted-brands" aria-label={dictionary.trustedBrands.logoListLabel}>
      <div className="shell redesign-trust-heading"><p>Teams, agencies &amp; brands collaborated with</p><span>Direct client builds &amp; agency partnerships</span></div>
      <div className="trusted-brands-shell">
        <div ref={viewportRef} className="trusted-brands-marquee" tabIndex={0} role="region" aria-label="Company logos. Animation pauses while focused.">
          <div className="trusted-brands-track" style={{ animationDuration: `${42 * cycles}s` }}>
            {renderLogoTrack()}
            {renderLogoTrack(true)}
          </div>
        </div>
      </div>
    </section>
  );
}
