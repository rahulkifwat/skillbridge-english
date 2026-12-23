import HeroCarousel from "@/components/home/HeroCarousel";
import { ButtonLink, H2, Section, VideoFigure } from "@/components/ui/primitives";
import { copyFor, getLocale } from "@/lib/locale";
import { DIRECTOR_SCRIPT, PAGES } from "@/content/copy";

export default async function HomePage() {
  const locale = await getLocale();
  const t = copyFor(locale);
  const p = PAGES.home[locale];

  const labels = {
    label: p.carouselLabel,
    previous: p.carouselPrevious,
    next: p.carouselNext,
    pause: p.carouselPause,
    play: p.carouselPlay,
    goTo: p.carouselGoTo,
    of: p.carouselOf,
  };

  return (
    <>
      <HeroCarousel slides={p.slides} labels={labels} pendingImage={t.pendingImage} />

      <Section tone="soft">
        <H2>{p.programTitle}</H2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {p.programFacts.map((fact) => (
            <li key={fact} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-base font-medium text-ink">{fact}</li>
          ))}
        </ul>
      </Section>
 
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <VideoFigure
            title={p.welcomeTitle}
            duration={`${t.watchVideo} · ${p.welcomeDuration}`}
            src={locale === "es" ? "/media/director_message_spanish.mp4" : "/media/Video_ENGLISH.mp4"}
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
