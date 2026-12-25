import React, { useCallback, useEffect, useState } from "react";
import { CommandPalette } from "@/components/CommandPalette";
import { Hero } from "@/components/Hero";
import { ProjectsDialog } from "@/components/ProjectsDialog";
import { BackgroundSections, ExperienceSection, ModelsSection, ProductsSection, SkillsSection } from "@/components/Sections";
import { CONTACT } from "@/lib/data";
import { TranslationProvider, useTranslations } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

const Portfolio: React.FC = () => {
  const { t } = useTranslations();
  const { theme, toggleTheme } = useTheme();
  const [dialog, setDialog] = useState<"search" | "projects" | null>(null);
  const [projectQuery, setProjectQuery] = useState("");
  const closeDialog = useCallback(() => setDialog(null), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setDialog(current => (current === "search" ? null : "search"));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showProjects = (query: string) => {
    setProjectQuery(query);
    setDialog("projects");
  };

  return (
    <>
      <a href="#content" className="skip-link">{t("Skip to content")}</a>
      <Hero theme={theme} toggleTheme={toggleTheme} onSearch={() => setDialog("search")} />

      <main id="content" className="page py-16 sm:py-24 flex flex-col gap-20 sm:gap-28">
        <ExperienceSection />
        <ModelsSection />
        <ProductsSection onShowAll={() => showProjects("")} />
        <SkillsSection onSelectSkill={showProjects} />
        <BackgroundSections />
      </main>

      <footer className="hero">
        <div className="page py-14 sm:py-20">
          <p className="text-3xl sm:text-5xl font-semibold tracking-tight">{t("Have a role in mind? Let's talk.")}</p>
          <a href={`mailto:${CONTACT.email}`} className="mt-3 inline-block text-lg sm:text-2xl text-spark hover:underline underline-offset-4 break-all">{CONTACT.email}</a>
          <p className="mt-12 text-sm text-white/80">
            © {new Date().getFullYear()} {CONTACT.name} · <a href={CONTACT.source} target="_blank" rel="noreferrer" className="underline underline-offset-2">{t("Source code")}</a>
          </p>
        </div>
      </footer>

      {dialog === "projects" && <ProjectsDialog initialQuery={projectQuery} onClose={closeDialog} />}
      {dialog === "search" && <CommandPalette theme={theme} toggleTheme={toggleTheme} onClose={closeDialog} />}
    </>
  );
};

export const App: React.FC = () => (
  <TranslationProvider>
    <Portfolio />
  </TranslationProvider>
);

export default App;
