import React, { useState } from "react";
import { Search } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { useTranslations } from "@/lib/i18n";
import { matchesProject } from "@/lib/skills";
import { CloseButton, Dialog, ProjectLinks, StackList } from "@/components/ui";

export const ProjectsDialog: React.FC<{ initialQuery: string; onClose: () => void }> = ({ initialQuery, onClose }) => {
  const { t, tx } = useTranslations();
  const [query, setQuery] = useState(initialQuery);
  const results = PROJECTS.filter(project => matchesProject(project, tx(project.summary), query));

  return (
    <Dialog label={t("All projects")} onClose={onClose} className="w-[min(920px,94vw)] h-[84dvh]">
      <div className="flex flex-col h-full">
        <div className="p-5 sm:p-7 pb-4 border-b border-rule-soft">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-semibold tracking-tight">{t("All projects")}</h2>
            <CloseButton onClose={onClose} />
          </div>
          <label className="mt-4 flex items-center gap-3 rounded-lg border border-rule-soft px-3 focus-within:border-accent">
            <Search size={17} className="text-ink-3 shrink-0" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder={t("Search by name, topic or technology")}
              aria-label={t("Search by name, topic or technology")}
              className="w-full py-2.5 bg-transparent outline-none"
            />
          </label>
        </div>

        <ul className="flex-1 overflow-y-auto px-5 sm:px-7">
          {results.map(project => (
            <li key={project.id} className="py-6 border-b border-rule-soft last:border-none">
              <div className="flex justify-between items-baseline gap-3">
                <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
                <span className="text-sm text-ink-3">{project.year}</span>
              </div>
              <p className="mt-1 text-ink-2 leading-relaxed">{tx(project.summary)}</p>
              <StackList stack={project.stack} />
              <ProjectLinks name={project.name} links={project.links} />
            </li>
          ))}
          {results.length === 0 && <li className="py-16 text-center text-ink-3">{t("No results found")}</li>}
        </ul>
      </div>
    </Dialog>
  );
};
