"use client";

import { BarChart3, Layers, Rocket, Sparkles } from "lucide-react";
import { PageVideoShell } from "@/components/page-video-shell";
import { ProjectGallery } from "@/components/project-gallery";
import { useLanguage } from "@/components/language-context";
import { projectCategories, projects } from "@/data/portfolio";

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

function Kicker({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-1.5 text-xs font-mono font-semibold uppercase tracking-widest text-teal-300 backdrop-blur-md">
      <Icon className="h-3.5 w-3.5 text-teal-300 shrink-0" />
      <span>{label}</span>
    </div>
  );
}

export function ProjectsPageClient() {
  const { lang, t } = useLanguage();
  return (
    <PageVideoShell className="projects-index-shell overflow-x-hidden">
      <div dir={lang === "ar" ? "rtl" : "ltr"}>
        {/* Top Header Banner */}
        <section className="container-shell mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-12 text-center flex flex-col items-center">
          <div className="mb-4">
            <Kicker
              icon={Rocket}
              label={t(
                "05 / المشاريع ونماذج الأعمال · SQL & Power BI",
                "05 / Portfolio Projects · SQL & Power BI"
              )}
            />
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white max-w-4xl drop-shadow-2xl">
            <GradientTitle>{t("المشاريع ونماذج الأعمال", "Projects & Case Studies")}</GradientTitle>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-100 max-w-3xl leading-relaxed">
            {t(
              "تصفّح مشاريع T-SQL ولوحات Power BI بحسب المجال، أو انتقل مباشرة إلى أي دراسة حالة. اضغط على أي صورة لمشاهدتها بحجم أكبر مع الحفاظ على الدقة الأصلية.",
              "Browse T-SQL queries and interactive Power BI dashboards by industry, or open any case study for full business insights and high-resolution previews."
            )}
          </p>

          {/* Highlight KPI Stat Cards */}
          <div className="mt-10 w-full max-w-5xl grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-5 rounded-2xl border border-teal-400/30 bg-[#121826]/80 backdrop-blur-xl shadow-lg flex flex-col justify-between hover:border-teal-400/60 transition">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.68rem] uppercase font-bold tracking-wider text-teal-300">
                  {t("المشاريع المعروضة", "Featured Projects")}
                </span>
                <BarChart3 className="h-4 w-4 text-teal-300 shrink-0" />
              </div>
              <div className="mt-3">
                <span className="text-3xl font-black text-white font-mono">{projects.length}</span>
                <span className="block text-xs text-slate-100 mt-0.5">
                  {t("مشاريع SQL و Power BI", "SQL & Power BI Cases")}
                </span>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-purple-400/30 bg-[#121826]/80 backdrop-blur-xl shadow-lg flex flex-col justify-between hover:border-purple-400/60 transition">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.68rem] uppercase font-bold tracking-wider text-purple-300">
                  {t("قطاعات الأعمال", "Business Domains")}
                </span>
                <Layers className="h-4 w-4 text-purple-300 shrink-0" />
              </div>
              <div className="mt-3">
                <span className="text-3xl font-black text-white font-mono">
                  {projectCategories.length - 1}
                </span>
                <span className="block text-xs text-slate-100 mt-0.5">
                  {t("مجالات تشغيلية وتجارية", "Operational Sectors")}
                </span>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-amber-400/30 bg-[#121826]/80 backdrop-blur-xl shadow-lg flex flex-col justify-between hover:border-amber-400/60 transition">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.68rem] uppercase font-bold tracking-wider text-amber-300">
                  {t("التدريب المهني", "Certified Training")}
                </span>
                <Sparkles className="h-4 w-4 text-amber-300 shrink-0" />
              </div>
              <div className="mt-3">
                <span className="text-3xl font-black text-white font-mono">185+</span>
                <span className="block text-xs text-slate-100 mt-0.5">
                  {t("ساعة تدريب تحليل بيانات", "Data Analytics Hours")}
                </span>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-rose-400/30 bg-[#121826]/80 backdrop-blur-xl shadow-lg flex flex-col justify-between hover:border-rose-400/60 transition">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.68rem] uppercase font-bold tracking-wider text-rose-300">
                  {t("أدوات النمذجة", "Core Stack")}
                </span>
                <Sparkles className="h-4 w-4 text-rose-300 shrink-0" />
              </div>
              <div className="mt-3">
                <span className="text-2xl font-black text-white font-mono">SQL &amp; DAX</span>
                <span className="block text-xs text-slate-100 mt-0.5">
                  Data Modeling &amp; ETL
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Project Gallery Component */}
        <ProjectGallery />
      </div>
    </PageVideoShell>
  );
}
