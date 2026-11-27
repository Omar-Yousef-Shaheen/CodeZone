import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { experience } from "../data/experience";
import SectionTitle from "./SectionTitle";

const INITIAL_COUNT = 3;

export default function Experience() {
  const [expanded, setExpanded] = useState(false);
  const firstExtraRef = useRef<HTMLElement>(null);
  const remainingCount = Math.max(0, experience.length - INITIAL_COUNT);

  useEffect(() => {
    if (expanded) firstExtraRef.current?.focus({ preventScroll: true });
  }, [expanded]);

  return (
    <section id="experience" className="section section-tint">
      <div className="shell">
        <SectionTitle
          eyebrow="Experience"
          title="Work across teams & clients."
          accent="teams & clients."
          description="A concise view of my WordPress, WooCommerce, Shopify, responsive implementation, and website improvement experience."
        />
        <div id="experience-cards" className={`experience-grid${expanded ? " is-expanded" : ""}`}>
          {experience.map((item, index) => (
            <article
              key={`${item.company}-${item.date}`}
              className="experience-card"
              ref={index === INITIAL_COUNT ? firstExtraRef : undefined}
              tabIndex={-1}
            >
              <div className="experience-topline">
                <span className="experience-date">{item.date}</span>
                {item.current && <span className="experience-current">Current</span>}
              </div>
              <h3>{item.company}</h3>
              <p className="experience-title">{item.title}</p>
              <ul>
                {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </article>
          ))}
        </div>
        {!expanded && remainingCount > 0 && (
          <div className="experience-load-more">
            <button className="btn btn-primary" type="button" aria-controls="experience-cards" aria-expanded={expanded} onClick={() => setExpanded(true)}>
              Load More Experience ({remainingCount}) <ChevronDown aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
