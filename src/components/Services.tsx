import { handleSectionNavigation } from "../utils/sectionNavigation";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { services } from "../data/services";
import { ServiceIcon } from "./Icon";
import SectionTitle from "./SectionTitle";

export default function Services() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollServices = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const isRtl = window.getComputedStyle(track).direction === "rtl";
    track.scrollBy({ left: direction * (isRtl ? -1 : 1) * ((card?.getBoundingClientRect().width ?? track.clientWidth) + 16), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return (
    <section id="services" className="section section-tint">
      <div className="shell">
        <SectionTitle
          eyebrow="Services"
          title="Build, improve & optimize."
          accent="improve & optimize."
          description="Practical delivery for business websites, online stores, responsive interfaces, and existing sites that need attention."
        />
        <div className="service-carousel-controls" aria-label="Services carousel controls"><button type="button" aria-label="Previous service" onClick={() => scrollServices(-1)}><ArrowLeft aria-hidden="true" /></button><button type="button" aria-label="Next service" onClick={() => scrollServices(1)}><ArrowRight aria-hidden="true" /></button></div>
        <div className="service-grid" ref={trackRef} tabIndex={0} role="region" aria-label="Website services">
          {services.map((service, index) => (
            <article key={service.title} className={`service-card service-card-${index + 1}`}>
              <span className="service-number">0{index + 1}</span>
              <span className="service-icon"><ServiceIcon name={service.icon} /></span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-tags">
                {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a href="#contact" className="text-link" onClick={handleSectionNavigation}>
                Discuss this service <ArrowRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
