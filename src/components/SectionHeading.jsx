// Shared heading for every home-page section, so they all use the same
// icon size, title size, spacing and intro text style.
export default function SectionHeading({ icon: Icon, title, intro, id }) {
  return (
    <div className="text-center mb-12 max-w-2xl mx-auto">
      <h2 id={id} className="type-h2 flex items-center justify-center gap-2.5">
        {Icon && <Icon sx={{ fontSize: { xs: 26, sm: 30 } }} className="text-[var(--button)]" aria-hidden />}
        {title}
      </h2>
      {intro && <p className="type-body mt-3">{intro}</p>}
    </div>
  );
}
