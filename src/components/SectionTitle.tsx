type SectionTitleProps = { eyebrow: string; title: string; description?: string; accent?: string };

export default function SectionTitle({ eyebrow, title, description, accent }: SectionTitleProps) {
  const suffix = accent && title.endsWith(accent) ? accent : undefined;
  return (
    <div className="section-title">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{suffix ? <>{title.slice(0, -suffix.length)}<span className="accent-text">{suffix}</span></> : title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
