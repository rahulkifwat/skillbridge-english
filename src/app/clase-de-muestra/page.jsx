import SampleWorkbook from "@/components/sample/SampleWorkbook";
import { ButtonLink, PageHero, PendingVideo, Section } from "@/components/ui/primitives";
import { copyFor, getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function SampleLessonPage() {
  const locale = await getLocale();
  const t = copyFor(locale);
  const p = PAGES.sample[locale];

  return (
    <>
      <PageHero title={p.title} intro={p.text} />
      <Section>
        {/* The Maya & Leo video file is not supplied yet. The slot names it instead of showing a fake player. */}
        <PendingVideo
          title={t.sampleButton}
          duration={"2 min"}
          pendingLabel={t.pendingVideo}
          pendingText={t.pendingAsset}
        />
        <div className="mt-10">
          <SampleWorkbook />
        </div>
        <div className="mt-10">
          <ButtonLink href="/evaluacion-de-ingreso">{p.backCta}</ButtonLink>
        </div>
      </Section>
    </>
  );
}
