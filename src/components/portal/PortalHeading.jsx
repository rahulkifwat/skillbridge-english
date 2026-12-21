// Page title inside My Space, where the full-width PageHero would not fit beside the menu.
export default function PortalHeading({ eyebrow, title, intro }) {
  return (
    <header className="mb-8">
      {eyebrow && <p className="text-sm font-semibold text-teal-800">{eyebrow}</p>}
      <h1 className="text-3xl font-bold tracking-tight text-ink">{title}</h1>
      {intro && <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700">{intro}</p>}
    </header>
  );
}
