import { useHeroTypewriter } from "../utils/heroTypewriter";
import { ArrowDown } from "lucide-react";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { useI18n } from "../i18n/useI18n";
import { handleSectionNavigation } from "../utils/sectionNavigation";
import heroImage from "../assets/images/redesign/hero-banner.webp";

const FIRST_LINE = "WEBSITES & STORES";
const SECOND_LINE = "BUILT WITH PURPOSE";
const TOTAL_CHARACTERS = FIRST_LINE.length + SECOND_LINE.length;

export default function Hero() {
  const { dictionary } = useI18n();
  const visibleCharacters = useHeroTypewriter(FIRST_LINE.length, TOTAL_CHARACTERS);
  const renderWords = (text: string, offset: number, secondLine = false) => {
    let characterIndex = offset;
    return text.split(/(\s+)/).map((word, wordIndex) => {
      const start = characterIndex;
      characterIndex += word.length;
      return (
        <span className={[word.trim() ? "typewriter-word" : "", secondLine ? (start < FIRST_LINE.length + "BUILT WITH ".length ? "outline-text" : "accent-text") : ""].filter(Boolean).join(" ")} key={wordIndex}>
          {Array.from(word).map((character, index) => (
            <span className="typewriter-character" style={{ visibility: start + index < visibleCharacters ? "visible" : "hidden" }} key={index}>{character}</span>
          ))}
        </span>
      );
    });
  };
  return (
    <section id="home" className="redesign-hero">
      <img className="redesign-hero-image" src={heroImage} alt="" aria-hidden="true" fetchPriority="high" />
      <div className="redesign-hero-scrim" aria-hidden="true" />
      <div className="shell redesign-hero-inner">
        <div className="redesign-hero-copy">
          <p className="eyebrow">{profile.name} · Frontend Developer · WordPress &amp; Shopify</p>
          <h1
            className="typewriter-heading"
            aria-label={FIRST_LINE + " " + SECOND_LINE}
            data-typing-state={visibleCharacters >= TOTAL_CHARACTERS ? "complete" : "typing"}
            data-visible-characters={visibleCharacters}
          >
            <span className="typewriter-line" aria-hidden="true">{renderWords(FIRST_LINE, 0)}</span>
            <span className="typewriter-line" aria-hidden="true">
              {renderWords(SECOND_LINE, FIRST_LINE.length, true)}
            </span>
          </h1>
          <p className="redesign-hero-description">I build and improve WordPress websites, WooCommerce stores, Shopify storefronts, and responsive frontend experiences.</p>
          <div className="redesign-hero-actions">
            <a className="btn btn-primary" href="#projects" onClick={handleSectionNavigation}>Explore My Work <ArrowDown aria-hidden="true" /></a>
            <a className="btn btn-secondary" href="#contact" onClick={handleSectionNavigation}>Start a Project</a>
          </div>
          <dl className="redesign-metrics" aria-label={dictionary.hero.metricsLabel}>
            {dictionary.hero.metrics.map((metric, index) => <div key={metric.label}><dt>{index === 0 ? projects.length : metric.value}</dt><dd>{metric.label}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
