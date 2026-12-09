import { copyFor, getLocale } from "@/lib/locale";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata = {
  title: "SkillBridge English Academy",
  description: "Online English program: 24 units, A1 to C1, placement assessment and recorded classes.",
};

export default async function RootLayout({ children }) {
  const locale = await getLocale();
  const t = copyFor(locale);

  return (
    <html lang={locale} className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white text-slate-800">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-teal-800 focus:shadow"
        >
          {t.skip}
        </a>
        <Header locale={locale} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
