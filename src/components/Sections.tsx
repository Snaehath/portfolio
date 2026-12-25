import React from "react";
import clsx from "clsx";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, HACKATHONS, PROJECTS, SKILLS, type Project } from "@/lib/data";
import { useTranslations } from "@/lib/i18n";
import { hasProjects } from "@/lib/skills";
import { FormattedText, ProjectLinks, Section, StackList } from "@/components/ui";

const MODELS = PROJECTS.filter(project => project.featured?.kind === "model");
const PRODUCTS = PROJECTS.filter(project => project.featured?.kind === "product");

export const ExperienceSection: React.FC = () => {
  const { t, tx } = useTranslations();
  return (
    <Section id="experience" title={t("Experience")}>
      <div className="flex flex-col gap-12">
        {EXPERIENCE.map(experience => (
          <article key={experience.id}>
            <h3 className="text-2xl font-semibold tracking-tight">{experience.role}, {experience.company}</h3>
            <p className="mt-1 text-ink-3">{t(experience.type)}, {tx(experience.period)}</p>
            <Bullets items={experience.bullets.map(tx)} />
            <StackList stack={experience.stack} />
          </article>
        ))}
      </div>
    </Section>
  );
};

export const ModelsSection: React.FC = () => {
  const { t, tx } = useTranslations();
  return (
    <Section id="models" title={t("Models I trained")}>
      <div className="flex flex-col gap-14">
        {MODELS.map(model => (
          <article key={model.id}>
            <h3 className="text-2xl font-semibold tracking-tight">{model.name}</h3>
            <p className="mt-1 text-ink-2 max-w-2xl">{tx(model.summary)}</p>
            <dl className="mt-5 grid grid-cols-3 gap-4 sm:gap-8">
              {model.featured?.metrics?.map(metric => (
                <div key={metric.label.en} className="flex flex-col-reverse justify-end border-t-2 border-accent pt-3">
                  <dt className="mt-1 text-xs sm:text-sm text-ink-3 leading-snug">{tx(metric.label)}</dt>
                  <dd className="metric">{metric.value}</dd>
                </div>
              ))}
            </dl>
            <Bullets items={model.featured?.bullets.map(tx)} />
            <StackList stack={model.stack} />
            <ProjectLinks name={model.name} links={model.links} />
          </article>
        ))}
      </div>
    </Section>
  );
};

export const ProductsSection: React.FC<{ onShowAll: () => void }> = ({ onShowAll }) => {
  const { t } = useTranslations();
  return (
    <Section id="products" title={t("Products I built")}>
      <div className="grid md:grid-cols-2 gap-x-8 gap-y-14">
        {PRODUCTS.map((product, i) => <ProductCard key={product.id} product={product} wide={i === 0} />)}
      </div>
      <button onClick={onShowAll} className="button mt-12">{t("View all {count} projects", { count: PROJECTS.length })}</button>
    </Section>
  );
};

const ProductCard: React.FC<{ product: Project; wide: boolean }> = ({ product, wide }) => {
  const { tx } = useTranslations();
  const image = product.featured?.image;
  return (
    <article className={clsx("group", wide && "md:col-span-2")}>
      {image && (
        <div className={clsx("overflow-hidden rounded-xl bg-paper-2", wide ? "aspect-video md:aspect-[2/1]" : "aspect-video")}>
          <img src={image.src} alt={tx(image.alt)} width={1000} height={563} loading="lazy" className="product-image" />
        </div>
      )}
      <h3 className="mt-5 text-2xl font-semibold tracking-tight">{product.name}</h3>
      <p className="mt-1 text-ink-2 max-w-2xl">{tx(product.summary)}</p>
      <Bullets items={product.featured?.bullets.map(tx)} />
      <StackList stack={product.stack} />
      <ProjectLinks name={product.name} links={product.links} />
    </article>
  );
};

export const SkillsSection: React.FC<{ onSelectSkill: (skill: string) => void }> = ({ onSelectSkill }) => {
  const { t } = useTranslations();
  return (
    <Section id="skills" title={t("Skills")}>
      <p className="text-ink-3">{t("Select a highlighted skill to see the projects that use it.")}</p>
      <div className="mt-6 grid sm:grid-cols-2 gap-x-12 gap-y-8">
        {SKILLS.map(({ group, items }) => (
          <div key={group}>
            <h3 className="font-semibold">{t(group)}</h3>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-lg">
              {items.map(skill => (
                <li key={skill}>
                  {hasProjects(skill) ? (
                    <button onClick={() => onSelectSkill(skill)} className="link py-0.5">{skill}</button>
                  ) : (
                    <span className="inline-block py-0.5 text-ink-2">{skill}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export const BackgroundSections: React.FC = () => {
  const { t, tx } = useTranslations();
  return (
    <>
      <Section id="hackathons" title={t("Hackathons")}>
        <div className="grid sm:grid-cols-2 gap-10">
          {HACKATHONS.map(hackathon => (
            <article key={hackathon.title}>
              <h3 className="text-xl font-semibold tracking-tight">{hackathon.title}, {hackathon.year}</h3>
              <p className="mt-2 text-ink-2 leading-relaxed"><FormattedText text={tx(hackathon.detail)} /></p>
              {hackathon.link && <ProjectLinks name={hackathon.title} links={[{ label: "GitHub", url: hackathon.link }]} />}
            </article>
          ))}
        </div>
      </Section>

      <Section id="education" title={t("Education")}>
        <h3 className="text-xl font-semibold tracking-tight">{tx(EDUCATION.degree)}</h3>
        <p className="mt-1 text-ink-2">{EDUCATION.school}</p>
        <p className="text-ink-3">{t("Graduated {year}", { year: EDUCATION.graduated })}</p>
        <h3 className="mt-8 font-semibold">{t("Certifications")}</h3>
        <ul className="mt-2 flex flex-col gap-1 text-ink-2">
          {CERTIFICATIONS.map(({ name, issuer, url }) => (
            <li key={name}>
              {url ? <a href={url} target="_blank" rel="noreferrer" className="link">{name}</a> : name}, {issuer}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
};

const Bullets: React.FC<{ items?: string[] }> = ({ items = [] }) => (
  <ul className="bullets">
    {items.map(text => <li key={text}><FormattedText text={text} /></li>)}
  </ul>
);
