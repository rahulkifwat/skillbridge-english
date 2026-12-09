import { ButtonLink, H2, Section, VideoFigure } from "@/components/ui/primitives";
import { copyFor, getLocale } from "@/lib/locale";
import { DIRECTOR_SCRIPT, PAGES } from "@/content/copy";

export default async function HomePage() {
  const locale = await getLocale();
  const t = copyFor(locale);
  const p = PAGES.home[locale];

  return (
    <>
      <section className="bg-ink py-14 text-white sm:py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{p.headline}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{p.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/evaluacion-de-ingreso">{p.primaryCta}</ButtonLink>
              <ButtonLink href="/programa" variant="outline">{p.secondaryCta}</ButtonLink>
            </div>
            <p className="mt-4 text-sm">
              <a href="/clase-de-muestra" className="font-semibold text-teal-300 underline-offset-4 hover:underline">
                {p.sampleCta}
              </a>
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-ink-soft p-6">
            <h2 className="text-lg font-semibold">{p.programTitle}</h2>
            <ul className="mt-4 space-y-3">
              {p.programFacts.map((fact) => (
                <li key={fact} className="rounded-lg bg-white/5 px-4 py-3 text-base font-medium">{fact}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <VideoFigure
            title={p.welcomeTitle}
            duration={`${t.watchVideo} · ${p.welcomeDuration}`}
            src="/media/homepage-video.mp4"
          >
            <p className="mt-4 text-base text-slate-700">{p.welcomeText}</p>
          </VideoFigure>

          <div>
            <H2>{p.howTitle}</H2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">{p.howText}</p>
            <div className="mt-6">
              <ButtonLink href="/evaluacion-de-ingreso">{p.primaryCta}</ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <details className="rounded-2xl border border-slate-200 bg-white p-6">
          <summary className="cursor-pointer text-lg font-semibold text-ink">{p.scriptTitle}</summary>
          <div className="mt-6 space-y-6">
            {DIRECTOR_SCRIPT[locale].map((segment) => (
              <div key={segment.time}>
                <p className="text-sm font-semibold text-teal-800">{segment.time} · {segment.title}</p>
                <p className="mt-1 text-base leading-relaxed text-slate-700">{segment.text}</p>
              </div>
            ))}
          </div>
        </details>
      </Section>
    </>
  );
}
