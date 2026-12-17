import Image from "next/image";
import { HiLockClosed } from "react-icons/hi2";
import { Card, H2, H3, PageHero, Prose, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

// The sign-in form is shown with its fields and buttons, but it cannot submit: the account service
// is not part of this project yet. Nothing is sent, and the page says so.
// The student menu is shown as locked until a student signs in (upgrade spec, section 7).
export default async function MySpacePage() {
  const locale = await getLocale();
  const p = PAGES.myspace[locale];

  return (
    <>
      <PageHero title={p.title} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <H2>{p.accessTitle}</H2>
            <Prose>{p.access}</Prose>
            <form className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" aria-describedby="myspace-status">
              <div>
                <label htmlFor="myspace-email" className="block text-sm font-semibold text-ink">{p.emailLabel}</label>
                <input id="myspace-email" type="email" autoComplete="username" disabled className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-100 px-4 py-3 text-base" />
              </div>
              <div>
                <label htmlFor="myspace-password" className="block text-sm font-semibold text-ink">{p.passwordLabel}</label>
                <input id="myspace-password" type="password" autoComplete="current-password" disabled className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-100 px-4 py-3 text-base" />
              </div>
              <p id="myspace-status" className="rounded-lg bg-teal-50 p-3 text-sm text-teal-900">{p.notice}</p>
              <div className="flex flex-wrap gap-3">
                <button type="submit" disabled className="rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white opacity-60">{p.signIn}</button>
                <button type="button" disabled className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-ink opacity-60">{p.createAccount}</button>
                <button type="button" disabled className="rounded-lg px-3 py-3 text-sm font-semibold text-teal-800 underline opacity-60">{p.forgot}</button>
              </div>
            </form>
            <div className="relative mt-8 aspect-4/3 overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src="/media/Student_dashboard_preview.jpg"
                alt={p.dashboardImage}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <Card>
            <H3>{p.menuTitle}</H3>
            <ul className="mt-4 space-y-2">
              {p.menu.map((item) => (
                <li key={item} className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-4 py-3 text-base text-slate-500">
                  <span>{item}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                    <HiLockClosed className="h-4 w-4" aria-hidden="true" />
                    {p.lockedHint}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>
    </>
  );
}
