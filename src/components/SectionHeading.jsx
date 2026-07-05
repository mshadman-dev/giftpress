/**
 * Shared "eyebrow + heading + description" block used at the top of
 * most sections across the site (gold rule / eyebrow / display heading).
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center", // "center" | "left"
  className = "",
}) {
  const alignClasses =
    align === "center"
      ? "text-center items-center mx-auto"
      : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignClasses} ${className}`}>
      <div className="flex items-center gap-3">
        <span className="gold-rule"></span>
        <span className="eyebrow">{eyebrow}</span>
        {align === "center" && <span className="gold-rule"></span>}
      </div>
      <h2 className="font-display text-3xl md:text-5xl leading-[1.05] text-emerald-deep">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
