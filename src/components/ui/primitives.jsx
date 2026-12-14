import Link from "next/link";

// Shared page primitives. Kept small and dependency-free so each page reads as its PDF section.

export function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Section({ children, className = "", id, tone = "plain" }) {
  const tones = {
    plain: "bg-white",
    soft: "bg-slate-50",
    brand: "bg-teal-50",
  };
  return (
    <section id={id} className={`py-12 sm:py-16 ${tones[tone]} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function PageHero({ eyebrow, title, intro, children }) {
  return (
    <div className="bg-ink py-12 text-white sm:py-16">
      <Container>
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-teal-300">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {intro && <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </div>
  );
}

export function H2({ children, className = "" }) {
  return <h2 className={`text-2xl font-bold tracking-tight text-ink sm:text-3xl ${className}`}>{children}</h2>;
}

export function H3({ children, className = "" }) {
  return <h3 className={`text-lg font-semibold text-ink ${className}`}>{children}</h3>;
}

export function Prose({ children, className = "" }) {
  return <p className={`mt-3 max-w-3xl text-base leading-relaxed text-slate-700 ${className}`}>{children}</p>;
}

export function ButtonLink({ href, children, variant = "primary" }) {
  const styles = {
    primary: "bg-teal-600 text-white hover:bg-teal-700",
    outline: "border border-white/40 text-white hover:bg-white/10",
    dark: "border border-slate-300 text-ink hover:bg-slate-100",
  };
  return (
    <Link href={href} className={`inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition ${styles[variant]}`}>
      {children}
    </Link>
  );
}

export function Card({ children, className = "" }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}>{children}</div>;
}

export function Steps({ items }) {
  return (
    <ol className="mt-8 grid gap-6 md:grid-cols-2">
      {items.map((item, index) => (
        <li key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">{index + 1}</p>
          <h3 className="mt-1 text-lg font-semibold text-ink">{item.title}</h3>
          <p className="mt-2 text-base leading-relaxed text-slate-700">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

// Image slot for a photo or illustration the PDF specifies but that has not been supplied. It names the
// visual the spec asks for and says the file is pending, instead of showing a stock image.
export function ImageSlot({ label, pendingLabel, pendingText, className = "" }) {
  return (
    <figure aria-label={label} className={`flex min-h-48 flex-col justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center ${className}`}>
      <p className="text-sm font-semibold text-amber-800">{pendingLabel}</p>
      <p className="mt-1 text-sm text-slate-700">{pendingText}</p>
      <figcaption className="mt-3 text-sm text-slate-600">{label}</figcaption>
    </figure>
  );
}

// A call-to-action whose target does not exist yet (for example, a PDF file that has not been supplied).
// It is announced as disabled, and the reason is shown next to it.
export function PendingAction({ label, note }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <span aria-disabled="true" className="inline-flex cursor-not-allowed items-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-500">
        {label}
      </span>
      <p className="text-sm text-slate-600">{note}</p>
    </div>
  );
}

// Playable video with native controls. Used when the file exists under public/media.
export function VideoFigure({ title, duration, src, children }) {
  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <figcaption>
        <p className="text-base font-semibold text-ink">{title}</p>
        {duration && <p className="mt-1 text-sm text-slate-600">{duration}</p>}
      </figcaption>
      <video className="mt-4 w-full rounded-lg bg-black" controls preload="metadata" playsInline src={src} />
      {children}
    </figure>
  );
}

export function PendingVideo({ title, duration, pendingLabel, pendingText, children }) {
  return (
    <figure className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6">
      <figcaption>
        <p className="text-base font-semibold text-ink">{title}</p>
        {duration && <p className="mt-1 text-sm text-slate-600">{duration}</p>}
      </figcaption>
      <div role="status" className="mt-4 rounded-lg bg-white p-4 text-sm text-slate-700">
        <p className="font-semibold text-amber-800">{pendingLabel}</p>
        <p className="mt-1">{pendingText}</p>
      </div>
      {children}
    </figure>
  );
}
