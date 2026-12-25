import { PROJECTS, SKILLS, type Project } from "@/lib/data";

const SKILL_NAMES = new Set(SKILLS.flatMap(({ items }) => items.map(item => item.toLowerCase())));

export const hasProjects = (skill: string) => PROJECTS.some(project => project.stack.includes(skill));

/** A skill name matches the stack exactly ("React" is not "React Native"); anything else is a text search. */
export const matchesProject = (project: Project, summary: string, query: string) => {
  const needle = query.trim().toLowerCase();
  return SKILL_NAMES.has(needle)
    ? project.stack.some(item => item.toLowerCase() === needle)
    : [project.name, summary, ...project.stack].join(" ").toLowerCase().includes(needle);
};
