import React, { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { CONTACT, PROJECTS } from "@/lib/data";
import { useTranslations } from "@/lib/i18n";
import type { Theme } from "@/lib/theme";
import { Dialog } from "@/components/ui";

interface Command {
  tag: string;
  label: string;
  keywords?: string;
  run: () => void;
}

interface CommandPaletteProps {
  theme: Theme;
  toggleTheme: () => void;
  onClose: () => void;
}

const open = (url: string) => window.open(url, "_blank", "noopener");
const jumpTo = (id: string) => document.getElementById(id)?.scrollIntoView();

export const CommandPalette: React.FC<CommandPaletteProps> = ({ theme, toggleTheme, onClose }) => {
  const { t, tx } = useTranslations();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const commands: Command[] = [
    { tag: t("Section"), label: t("Experience"), run: () => jumpTo("experience") },
    { tag: t("Section"), label: t("Models"), run: () => jumpTo("models") },
    { tag: t("Section"), label: t("Products"), run: () => jumpTo("products") },
    { tag: t("Section"), label: t("Hackathons"), run: () => jumpTo("hackathons") },
    { tag: t("Section"), label: t("Skills"), run: () => jumpTo("skills") },
    { tag: t("Action"), label: t("View resume"), run: () => open(CONTACT.resume) },
    { tag: t("Action"), label: t(theme === "dark" ? "Use light theme" : "Use dark theme"), run: toggleTheme },
    { tag: t("Contact"), label: t("Send an email"), keywords: CONTACT.email, run: () => window.location.assign(`mailto:${CONTACT.email}`) },
    { tag: t("Contact"), label: "GitHub", run: () => open(CONTACT.github) },
    { tag: t("Contact"), label: "LinkedIn", run: () => open(CONTACT.linkedin) },
    ...PROJECTS.filter(project => project.links.length > 0).map(project => ({
      tag: t("Project"),
      label: project.name,
      keywords: [tx(project.summary), ...project.stack].join(" "),
      run: () => open(project.links[0].url),
    })),
  ];

  const needle = query.trim().toLowerCase();
  const results = commands.filter(command => [command.label, command.tag, command.keywords].join(" ").toLowerCase().includes(needle));

  useEffect(() => {
    listRef.current?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const select = (command: Command | undefined) => {
    if (!command) return;
    onClose();
    // Run after the dialog has closed and returned focus, so section jumps are not undone.
    setTimeout(command.run, 0);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIndex(i => Math.max(0, Math.min(i + 1, results.length - 1)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setIndex(i => Math.max(i - 1, 0));
    } else if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault();
      select(results[index]);
    }
  };

  return (
    <Dialog label={t("Search the portfolio")} onClose={onClose} className="w-[min(580px,94vw)] mt-[12vh]">
      <label className="flex items-center gap-3 px-4 border-b border-rule-soft">
        <Search size={17} className="text-ink-3 shrink-0" aria-hidden />
        <input
          value={query}
          onChange={event => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded="true"
          aria-controls="command-list"
          aria-activedescendant={results[index] ? `command-${index}` : undefined}
          aria-label={t("Search the portfolio")}
          placeholder={t("Search the portfolio")}
          className="w-full py-4 bg-transparent outline-none text-base"
        />
      </label>
      <ul ref={listRef} id="command-list" role="listbox" aria-label={t("Search the portfolio")} className="max-h-[50dvh] overflow-y-auto py-1">
        {results.map((command, i) => (
          <li
            key={`${command.tag}-${command.label}`}
            id={`command-${i}`}
            role="option"
            aria-selected={i === index}
            onMouseMove={() => setIndex(i)}
            onClick={() => select(command)}
            className="flex items-center gap-4 px-4 py-2.5 cursor-pointer text-ink-2 aria-selected:bg-paper-2 aria-selected:text-ink"
          >
            <span className="w-20 shrink-0 text-xs text-ink-3">{command.tag}</span>
            <span className="text-[15px] truncate">{command.label}</span>
          </li>
        ))}
      </ul>
      {results.length === 0 && <p className="py-8 text-center text-ink-3">{t("No results found")}</p>}
      <p className="hidden sm:block px-4 py-2.5 border-t border-rule-soft text-xs text-ink-3">{t("↑↓ Navigate · ↵ Select · Esc Close")}</p>
    </Dialog>
  );
};
