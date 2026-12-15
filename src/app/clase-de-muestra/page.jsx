import SampleWorkbook from "@/components/sample/SampleWorkbook";
import { ButtonLink, PageHero, Section, VideoFigure } from "@/components/ui/primitives";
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
        <VideoFigure title={t.sampleButton} duration={"2 min"} src="/media/english_lesson_video.mp4" />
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
