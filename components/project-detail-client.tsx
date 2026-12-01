"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Database,
  Layers,
  Sparkles,
  Terminal,
  Wrench,
  Zap,
} from "lucide-react";
import { AdventureWorksCaseStudy } from "@/components/adventureworks-case-study";
import { PageVideoShell } from "@/components/page-video-shell";
import { ProjectMediaGallery } from "@/components/project-media-gallery";
import { SectionReveal } from "@/components/section-reveal";
import { useLanguage } from "@/components/language-context";
import { AW_COPY, AW_SQL_TAGS } from "@/data/adventureworks-sql";
import { categoryLabelsEn, type Project } from "@/data/portfolio";

const SQL_PROJECT_SLUG = "adventureworks-executive-sql-yoy-analysis";

function GradientTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`bg-gradient-to-l from-teal-300 via-slate-100 to-purple-300 bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
}

export function ProjectDetailClient({ project }: { project: Project }) {
  const { lang, t } = useLanguage();
  const BackArrow = lang === "ar" ? ArrowRight : ArrowLeft;

  if (project.slug === SQL_PROJECT_SLUG) {
    return (
      <PageVideoShell className="projects-detail-shell overflow-x-hidden">
        <div
          dir={lang === "ar" ? "rtl" : "ltr"}
          className={`relative w-full pt-28 pb-24 ${lang === "ar" ? "text-right" : "text-left"}`}
        >
          <section className="container-shell mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-teal-300 hover:text-white transition"
            >
              <BackArrow className="h-4 w-4" />
              <span>{t("العودة إلى كافة المشاريع", "Back to All Projects")}</span>
            </Link>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/60 bg-sky-400/15 px-3.5 py-1 text-xs font-mono font-bold text-sky-200 shadow-[0_0_20px_rgba(56,189,248,0.3)] animate-pulse">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-85" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-300" />
                  </span>
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                  <span>{t("SQL · كود تحليل قواعد بيانات", "SQL · Database Query Case Study")}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-slate-300">
                  <Database className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                  <span>SQL Server · AdventureWorks2022</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                <GradientTitle>{t(AW_COPY.titleAr, AW_COPY.titleEn)}</GradientTitle>
              </h1>

              <div className="flex flex-wrap gap-2">
                {AW_SQL_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <AdventureWorksCaseStudy />
          </section>
        </div>
      </PageVideoShell>
    );
  }

  const galleryImages =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [project.imageUrl];

  const displayTitle = t(project.title, project.titleEn || project.title);
  const displayCategory =
    lang === "ar"
      ? project.category
      : project.categoryEn || categoryLabelsEn[project.category] || project.category;
  const displaySummary = t(project.summary, project.summaryEn || project.summary);
  const displayImpact = t(project.impact, project.impactEn || project.impact);

  const primaryMetric = project.metrics[0]
    ? `${t(project.metrics[0].value, project.metrics[0].valueEn || project.metrics[0].value)} (${t(
        project.metrics[0].label,
        project.metrics[0].labelEn || project.metrics[0].label
      )})`
    : t("تحليل بيانات تشغيلي", "Operational Data Analysis");

  const coreTools = project.technologies.slice(0, 3).join(" · ");

  return (
    <PageVideoShell className="projects-detail-shell overflow-x-hidden">
      <div
        dir={lang === "ar" ? "rtl" : "ltr"}
        className={`relative w-full pt-28 pb-24 ${lang === "ar" ? "text-right" : "text-left"}`}
      >
        <section className="container-shell mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-teal-300 hover:text-white transition mb-6"
          >
            <BackArrow className="h-4 w-4" />
            <span>{t("العودة إلى كافة المشاريع", "Back to All Projects")}</span>
          </Link>

          <SectionReveal className="mb-8 p-4 sm:p-5 rounded-2xl border border-teal-400/35 bg-gradient-to-l from-teal-500/10 via-[#121826]/95 to-purple-500/10 backdrop-blur-xl shadow-xl">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-teal-300 mb-3">
              <Zap className="h-4 w-4 text-amber-300 shrink-0" />
              <span>
                {t("ملخص الـ 10 ثواني للـ HR والمدراء", "10-Second Executive Snapshot")}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-3.5 rounded-xl border border-white/10 bg-slate-950/60 flex items-start gap-3">
                <Database className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[0.7rem] font-mono text-slate-100">
                    {t("نطاق البيانات والمؤشر الأبرز", "Data Scope & Headline KPI")}
                  </span>
                  <span className="block text-sm font-bold text-white mt-0.5">
                    {primaryMetric}
                  </span>
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-white/10 bg-slate-950/60 flex items-start gap-3">
                <Wrench className="h-5 w-5 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[0.7rem] font-mono text-slate-100">
                    {t("الأدوات والمنهجية الأساسية", "Core Tools & Methods")}
                  </span>
                  <span className="block text-sm font-bold text-white font-mono mt-0.5">
                    {coreTools}
                  </span>
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-white/10 bg-slate-950/60 flex items-start gap-3">
                <Briefcase className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[0.7rem] font-mono text-slate-100">
                    {t("القرار الإداري المدعوم", "Supported Business Decision")}
                  </span>
                  <span className="block text-xs sm:text-sm font-semibold text-emerald-200 mt-0.5 line-clamp-2">
                    {displayImpact}
                  </span>
                </div>
              </div>
            </div>
          </SectionReveal>

          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <SectionReveal className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-widest text-teal-300 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>Power BI · {displayCategory}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                <GradientTitle>{displayTitle}</GradientTitle>
              </h1>

              <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                {displaySummary}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-teal-400/20 bg-[#121826] px-3 py-1 font-mono text-xs font-semibold text-teal-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SectionReveal>

            <SectionReveal className="lg:col-span-7">
              <ProjectMediaGallery
                images={galleryImages}
                title={displayTitle}
                category={displayCategory}
              />
            </SectionReveal>
          </div>
        </section>

        <section className="container-shell mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {project.metrics.map((m) => (
              <SectionReveal
                key={m.label}
                className="p-4 sm:p-5 rounded-2xl border border-teal-400/30 bg-[#121826]/85 backdrop-blur-xl shadow-xl flex flex-col justify-between text-center"
              >
                <span dir="ltr" className="text-xl sm:text-2xl font-black text-teal-300 font-mono">
                  {t(m.value, m.valueEn || m.value)}
                </span>
                <span className="text-xs text-slate-100 mt-1 font-medium">
                  {t(m.label, m.labelEn || m.label)}
                </span>
              </SectionReveal>
            ))}
          </div>
        </section>

        <section className="container-shell mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-14">
          <SectionReveal className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-[#121826]/85 backdrop-blur-xl shadow-2xl">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-6">
              {t(
                "ملخص دراسة الحالة (المشكلة ← الحل التحليلي ← الأثر الإداري)",
                "Case Study Breakdown (Problem → Analytical Approach → Results)"
              )}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 rounded-2xl border border-rose-500/20 bg-rose-500/5">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-400">
                  {t("01 / المشكلة والتحدي", "01 / Business Problem")}
                </span>
                <h3 className="text-base font-bold text-white mt-1.5 mb-2">
                  {t("ماذا كانت تعاني الإدارة؟", "What Was the Challenge?")}
                </h3>
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                  {t(project.problem, project.problemEn || project.problem)}
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-purple-500/20 bg-purple-500/5">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-400">
                  {t("02 / منهجية التحليل", "02 / Analytical Approach")}
                </span>
                <h3 className="text-base font-bold text-white mt-1.5 mb-2">
                  {t("كيف تم بناء اللوحة والنموذج؟", "How Was It Built?")}
                </h3>
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                  {t(project.approach, project.approachEn || project.approach)}
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-teal-500/20 bg-teal-500/5">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-400">
                  {t("03 / النتائج والقرارات", "03 / Results & Insights")}
                </span>
                <h3 className="text-base font-bold text-white mt-1.5 mb-2">
                  {t("أبرز الأرقام والرؤى المستخلصة", "Key Findings & Outcomes")}
                </h3>
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                  {t(project.result, project.resultEn || project.result)}
                </p>
              </div>
            </div>
          </SectionReveal>
        </section>

        <section className="container-shell mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SectionReveal className="p-6 rounded-2xl border border-white/10 bg-[#121826]/85 backdrop-blur-xl shadow-xl space-y-2">
              <div className="flex items-center gap-2 text-teal-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <h3 className="text-base font-bold text-white">
                  {t("بيانات المشروع والمعالجة (ETL & DAX)", "Dataset & Preparation (ETL & DAX)")}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                {t(project.dataset, project.datasetEn || project.dataset)} —{" "}
                {t(project.preprocessing, project.preprocessingEn || project.preprocessing)}
              </p>
            </SectionReveal>

            <SectionReveal className="p-6 rounded-2xl border border-white/10 bg-[#121826]/85 backdrop-blur-xl shadow-xl space-y-2">
              <div className="flex items-center gap-2 text-teal-300">
                <Layers className="h-4 w-4 shrink-0" />
                <h3 className="text-base font-bold text-white">
                  {t("هندسة النموذج والتحقق من الدقة", "Model Architecture & Validation")}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                {t(project.architecture, project.architectureEn || project.architecture)} —{" "}
                {t(project.evaluation, project.evaluationEn || project.evaluation)}
              </p>
            </SectionReveal>
          </div>
        </section>
      </div>
    </PageVideoShell>
  );
}
