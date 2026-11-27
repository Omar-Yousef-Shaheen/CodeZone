import { Download, Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigationItems } from "../data/navigation";
import { profile } from "../data/profile";
import { useI18n } from "../i18n/useI18n";
import { handleSectionNavigation } from "../utils/sectionNavigation";
import Logo from "./Logo";
import { useSectionNavigation } from "../utils/useSectionNavigation";

export default function Navbar({ appearance }: { appearance?: "stitch" }) {
  const { dictionary, locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { activeSection, scrolled } = useSectionNavigation(headerRef, appearance === "stitch");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const targetLocale = locale === "en" ? "ar" : "en";

  useEffect(() => {
    if (!open) return;
    firstMobileLinkRef.current?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header ref={headerRef} className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-menu-open" : ""}`}>
      <nav className="nav-shell" aria-label={dictionary.navbar.navigationLabel}>
        <a
          href="#home"
          className="logo-lockup"
          aria-current={appearance === "stitch" && activeSection === "home" ? "location" : undefined}
          aria-label={dictionary.brand.homeLinkLabel}
          onClick={handleSectionNavigation}
        >
          {appearance === "stitch" ? <span className="redesign-wordmark">Omar <span>Yousef</span></span> : <><Logo variant="horizontal" className="navbar-logo-horizontal" /><Logo variant="mark" className="navbar-logo-mark" /></>}
        </a>

        <div className="desktop-nav">
          {(appearance === "stitch" ? [navigationItems[3], navigationItems[1], navigationItems[2], ...navigationItems.slice(4)] : navigationItems).map((item) => (
            <a
              key={item.id}
              className={`nav-link${appearance === "stitch" && activeSection === item.id ? " is-active" : ""}`}
              aria-current={appearance === "stitch" && activeSection === item.id ? "location" : undefined}
              href={item.href}
              onClick={handleSectionNavigation}
            >
              {appearance === "stitch" && item.id === "projects" ? "Work" : dictionary.navigation[item.labelKey]}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          {appearance === "stitch" && <a className="btn btn-secondary nav-cv" href={profile.cvPath} target="_blank" rel="noopener noreferrer"><Download aria-hidden="true" />Download CV</a>}
          <div
            className="language-control"
            role="group"
            aria-label={dictionary.languageSwitcher.label}
          >
            <span id="current-language" className="sr-only" aria-live="polite">
              {dictionary.languageSwitcher.currentLanguage}
            </span>
            <button
              className="language-switcher"
              type="button"
              aria-label={dictionary.languageSwitcher.switchLanguage}
              aria-describedby="current-language"
              onClick={() => setLocale(targetLocale)}
            >
              <span lang={targetLocale} dir={targetLocale === "ar" ? "rtl" : "ltr"}>
                {dictionary.languageSwitcher.targetLanguage}
              </span>
            </button>
          </div>
          <a
            className="btn btn-small btn-primary nav-cta"
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={dictionary.navbar.ctaAriaLabel}
          >
            <MessageCircle aria-hidden="true" />
            {dictionary.navbar.cta}
          </a>
          <button
            ref={menuButtonRef}
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dictionary.navbar.closeMenu : dictionary.navbar.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <nav
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        aria-label={dictionary.navbar.mobileNavigationLabel}
        aria-hidden={!open}
      >
        <div className="mobile-menu-inner">
          {navigationItems.map((item, index) => (
            <a
              key={item.id}
              ref={index === 0 ? firstMobileLinkRef : undefined}
              className={`mobile-nav-link${appearance === "stitch" && activeSection === item.id ? " is-active" : ""}`}
              aria-current={appearance === "stitch" && activeSection === item.id ? "location" : undefined}
              href={item.href}
              tabIndex={open ? 0 : -1}
              onClick={(event) => {
                handleSectionNavigation(event, { onNavigate: () => { setOpen(false); menuButtonRef.current?.focus({ preventScroll: true }); } });
              }}
            >
              {dictionary.navigation[item.labelKey]}
            </a>
          ))}
          <a
            className="btn btn-primary mobile-project-cta"
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            aria-label={dictionary.navbar.ctaAriaLabel}
          >
            <MessageCircle aria-hidden="true" />
            {dictionary.navbar.cta}
          </a>
        </div>
      </nav>
    </header>
  );
}
