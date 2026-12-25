import React from "react";
import { Download, Github, Linkedin, Mail, Moon, Search, Sun } from "lucide-react";
import { VoicePlayer } from "@/components/VoicePlayer";
import { CONTACT } from "@/lib/data";
import { useLocale, useTranslations } from "@/lib/i18n";
import type { Theme } from "@/lib/theme";

interface HeroProps {
  theme: Theme;
  toggleTheme: () => void;
  onSearch: () => void;
}

export const Hero: React.FC<HeroProps> = ({ theme, toggleTheme, onSearch }) => {
  const { t } = useTranslations();
  const { locale, setLocale } = useLocale();
  const themeLabel = t(theme === "dark" ? "Use light theme" : "Use dark theme");

  return (
    <header className="hero">
      <div className="page py-5 sm:py-6 pb-12 sm:pb-14">
        <div className="flex items-center justify-between gap-3">
          <p className="hidden sm:block font-medium">{t("AI & Full-Stack Developer")}</p>
          <div className="flex items-center gap-1 -ml-3 sm:ml-0 sm:-mr-3">
            <button onClick={onSearch} className="hero-control gap-2 px-3">
              <Search size={17} aria-hidden /> {t("Search")}
              <kbd className="hidden sm:inline text-xs text-white/75">Ctrl K</kbd>
            </button>
            <button onClick={toggleTheme} aria-label={themeLabel} title={themeLabel} className="hero-control w-11">
              {theme === "dark" ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
            </button>
            <div role="group" aria-label={t("Language")} className="flex">
              {(["en", "de"] as const).map(language => (
                <button key={language} aria-pressed={locale === language} onClick={() => setLocale(language)} className="hero-control w-11 uppercase">
                  {language}
                </button>
              ))}
            </div>
          </div>
        </div>

        <h1 className="hero-name">{CONTACT.name}</h1>

        <div className="grid lg:grid-cols-2 gap-5 lg:gap-14 mt-6 sm:mt-8">
          <p className="text-3xl sm:text-4xl font-semibold leading-[1.1] tracking-tight text-balance">
            {t("I train small AI models and build the products around them.")}
          </p>
          <div>
            <p className="leading-relaxed text-white/90 max-w-xl">
              {t("I am a full-stack developer with a degree in Artificial Intelligence and Data Science. At GoodBards, I built the core of a customer data platform. In my own time, I train language and speech models from scratch and build desktop tools in Rust.")}
            </p>
            <p className="mt-3 leading-relaxed text-white/90 max-w-xl">
              <strong className="text-spark font-semibold">{t("Open to opportunities")}.</strong>{" "}
              {t("I am looking for roles in AI, full-stack, mobile and desktop engineering.")}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <a href={CONTACT.resume} download="Snaehath_P_Resume.pdf" className="hero-button hero-button-primary">
            <Download size={17} aria-hidden /> {t("Download resume")}
          </a>
          <a href={`mailto:${CONTACT.email}`} className="hero-button"><Mail size={17} aria-hidden /> {CONTACT.email}</a>
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className="hero-button"><Github size={17} aria-hidden /> GitHub</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="hero-button"><Linkedin size={17} aria-hidden /> LinkedIn</a>
        </div>

        <div className="mt-10 sm:mt-12"><VoicePlayer /></div>
      </div>
    </header>
  );
};
