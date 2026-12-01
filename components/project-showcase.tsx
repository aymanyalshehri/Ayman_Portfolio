"use client";

import Link from "next/link";
import { ExternalLink, Terminal } from "lucide-react";
import { getProjectImageUrl } from "@/components/project-card";
import { categoryLabelsEn, projects } from "@/data/portfolio";
import { SectionReveal } from "@/components/section-reveal";
import { useLanguage } from "@/components/language-context";

const SQL_PROJECT_SLUG = "adventureworks-executive-sql-yoy-analysis";

export function ProjectShowcase({
  description,
  title,
}: {
  description?: string;
  title?: string;
}) {
  const { lang, t } = useLanguage();
  const displayTitle =
    title || t("مشاريع ولوحات تحليل البيانات", "Data Analytics & BI Projects");
  const displayDescription =
    description ||
    t(
      "معرض لوحات التحكم التفاعلية ومشاريع SQL ودراسات الحالة التحليلية لأيمن يحيى الشهري.",
      "Showcase of interactive Power BI dashboards, T-SQL projects, and analytical case studies by Ayman Yahya Alshehri."
    );

  return (
    <section
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="container-shell pb-24"
    >
      <SectionReveal>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="section-kicker">
              {t("المشاريع ونماذج العمل", "Projects & Case Studies")}
            </span>
            <h2 className="text-3xl font-semibold text-white">{displayTitle}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-100">
              {displayDescription}
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 hover:text-cyan-100"
          >
            <ExternalLink className="h-4 w-4" />
            <span>{t("عرض كافة دراسات الحالة", "View All Case Studies")}</span>
          </Link>
        </div>
      </SectionReveal>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => {
          const isSql = project.slug === SQL_PROJECT_SLUG;
          const cat =
            lang === "ar"
              ? project.category
              : project.categoryEn || categoryLabelsEn[project.category] || project.category;
          const pTitle = t(project.title, project.titleEn || project.title);
          return (
            <SectionReveal
              key={project.slug}
              delay={(index % 3) * 0.04}
              className="glass-panel group overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-cyan-200/30"
            >
              <Link href={`/projects/${project.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#07111e]">
                  <img
                    src={encodeURI(getProjectImageUrl(project))}
                    alt={`${pTitle} preview`}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05060a]/76 via-transparent to-transparent" />
                  {isSql ? (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-sky-400/60 bg-slate-950/95 px-3 py-1 font-mono text-[11px] font-bold text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.4)] animate-pulse">
                      <span className="h-2 w-2 rounded-full bg-sky-400 animate-ping" />
                      <Terminal className="h-3 w-3 text-sky-300" />
                      <span>{t("SQL · كود تحليل", "SQL · Query Script")}</span>
                    </span>
                  ) : (
                    <span className="absolute left-4 top-4 rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[.16em] text-cyan-100">
                      {cat}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-base font-semibold text-white">{pTitle}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-100">
                    {project.metrics
                      .slice(0, 3)
                      .map((m) =>
                        `${t(m.label, m.labelEn || m.label)}: ${t(m.value, m.valueEn || m.value)}`
                      )
                      .join(" • ")}
                  </p>
                </div>
              </Link>
            </SectionReveal>
          );
        })}
      </div>
    </section>
  );
}
